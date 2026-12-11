//! Read-only, audience-scoped tools for bounded meeting research.
use chrono::{DateTime, Utc};
use rusqlite::{params_from_iter, types::Value};
use serde::{Deserialize, Serialize};

use crate::{Audience, Memory, MemoryError, Result};

pub const LIST_LIMIT: usize = 10;
pub const SEARCH_LIMIT: usize = 5;
pub const READ_CHARS: usize = 4_000;

#[derive(Debug, Clone, Default, Serialize, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct MeetingFilters {
    #[serde(default)]
    pub meeting_ids: Vec<String>,
    pub from: Option<DateTime<Utc>>,
    pub before: Option<DateTime<Utc>>,
    pub title: Option<String>,
    pub channel: Option<String>,
    pub folder: Option<String>,
    pub tag: Option<String>,
    pub participant: Option<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(tag = "action", rename_all = "snake_case", deny_unknown_fields)]
pub enum ResearchTool {
    List {
        filters: MeetingFilters,
        offset: usize,
        newest_first: bool,
        limit: usize,
    },
    Search {
        filters: MeetingFilters,
        query: String,
    },
    Read {
        meeting_id: String,
        section: ReadSection,
        offset: usize,
        char_offset: usize,
        start_ms: Option<u64>,
    },
}

#[derive(Debug, Clone, Copy, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub enum ReadSection {
    Summary,
    Decisions,
    Tasks,
    Transcript,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct Evidence {
    pub id: String,
    pub meeting_id: String,
    pub title: String,
    pub channel: String,
    pub started_at: DateTime<Utc>,
    pub kind: String,
    pub start_ms: Option<u64>,
    pub end_ms: Option<u64>,
    pub speakers: String,
    pub text: String,
    pub truncated: bool,
    /// Character range within an indexed chunk, for exact deduplication.
    pub char_offset: usize,
}

#[derive(Debug, Clone, Default, Serialize, Deserialize)]
pub struct ToolResult {
    pub evidence: Vec<Evidence>,
    pub has_more: bool,
    pub next_offset: Option<usize>,
    pub next_char_offset: Option<usize>,
}

pub(crate) fn bounded(text: &str, limit: usize) -> String {
    text.chars().take(limit).collect()
}

fn invalid(message: &str) -> MemoryError {
    MemoryError::InvalidResearch(message.into())
}

impl MeetingFilters {
    fn scope(&self, audience: &Audience) -> Result<(String, Vec<Value>)> {
        if self.meeting_ids.len() > 10 || self.meeting_ids.iter().any(|id| id.len() > 160) {
            return Err(invalid("at most ten meeting identifiers are allowed"));
        }
        if self.from.zip(self.before).is_some_and(|(a, b)| a >= b) {
            return Err(invalid("from must be earlier than before (exclusive)"));
        }
        let (visible, mut params) = audience.visible_meetings();
        let mut sql = format!("SELECT m.id FROM meeting m WHERE m.id IN ({visible})");
        if !self.meeting_ids.is_empty() {
            sql.push_str(&format!(
                " AND m.id IN ({})",
                vec!["?"; self.meeting_ids.len()].join(",")
            ));
            params.extend(self.meeting_ids.iter().cloned().map(Value::Text));
        }
        for (date, op) in [(self.from, ">="), (self.before, "<")] {
            if let Some(date) = date {
                sql.push_str(&format!(" AND julianday(m.started_at) {op} julianday(?)"));
                params.push(Value::Text(date.to_rfc3339()));
            }
        }
        for (field, value) in [
            ("m.title", &self.title),
            ("m.channel_name", &self.channel),
            ("m.folder", &self.folder),
        ] {
            if let Some(value) = value {
                validate_text(value)?;
                sql.push_str(&format!(" AND instr(lower({field}), lower(?)) > 0"));
                params.push(Value::Text(value.trim().into()));
            }
        }
        if let Some(value) = &self.tag {
            validate_text(value)?;
            sql.push_str(" AND EXISTS (SELECT 1 FROM link l WHERE l.meeting_id=m.id AND l.kind='tag' AND instr(lower(l.key), lower(?)) > 0)");
            params.push(Value::Text(crate::normalize_key(value)));
        }
        if let Some(value) = &self.participant {
            validate_text(value)?;
            // Attendance is the source of participants; topical person links also
            // contain non-attending assignees and must not be used here.
            sql.push_str(" AND (EXISTS (SELECT 1 FROM attendance a WHERE a.meeting_id=m.id AND instr(lower(a.display_name), lower(?)) > 0) OR EXISTS (SELECT 1 FROM chunk p WHERE p.meeting_id=m.id AND p.kind='transcript' AND instr(lower(p.speakers),lower(?))>0))");
            params.push(Value::Text(value.trim().into()));
            params.push(Value::Text(value.trim().into()));
        }
        Ok((sql, params))
    }
}

fn validate_text(text: &str) -> Result<()> {
    if text.trim().is_empty() || text.chars().count() > 200 {
        return Err(invalid("filter must contain 1–200 characters"));
    }
    Ok(())
}

impl Memory {
    /// Executes only typed read operations. Authorization is reapplied even for
    /// IDs supplied by the model or a previous conversation.
    pub fn research(
        &self,
        audience: &Audience,
        tool: &ResearchTool,
        query_vector: Option<&[f32]>,
    ) -> Result<ToolResult> {
        match tool {
            ResearchTool::List {
                filters,
                offset,
                newest_first,
                limit,
            } => {
                if !(1..=LIST_LIMIT).contains(limit) {
                    return Err(invalid("list limit must be between 1 and 10"));
                }
                let (scope, mut params) = filters.scope(audience)?;
                let offset = i64::try_from(*offset).map_err(|_| invalid("invalid offset"))?;
                let order = if *newest_first { "DESC" } else { "ASC" };
                let sql = format!("SELECT id,title,channel_name,started_at,(SELECT group_concat(display_name,', ') FROM attendance a WHERE a.meeting_id=meeting.id) FROM meeting WHERE id IN ({scope}) ORDER BY julianday(started_at) {order}, id LIMIT ? OFFSET ?");
                params.push(Value::Integer(*limit as i64 + 1));
                params.push(Value::Integer(offset));
                let mut stmt = self.conn.prepare(&sql)?;
                let mut evidence = stmt
                    .query_map(params_from_iter(params), |row| {
                        let id: String = row.get(0)?;
                        Ok(Evidence {
                            id: format!("meeting:{id}"),
                            meeting_id: id,
                            title: bounded(&row.get::<_, String>(1)?, 160),
                            channel: bounded(&row.get::<_, String>(2)?, 100),
                            started_at: read_date(row, 3)?,
                            kind: "metadata".into(),
                            start_ms: None,
                            end_ms: None,
                            speakers: bounded(
                                &row.get::<_, Option<String>>(4)?.unwrap_or_default(),
                                160,
                            ),
                            text: String::new(),
                            truncated: false,
                            char_offset: 0,
                        })
                    })?
                    .collect::<std::result::Result<Vec<_>, _>>()?;
                let more = evidence.len() > *limit;
                evidence.truncate(*limit);
                Ok(ToolResult {
                    evidence,
                    has_more: more,
                    next_offset: more.then_some(offset as usize + *limit),
                    next_char_offset: None,
                })
            }
            ResearchTool::Search { filters, query } => {
                self.research_search(audience, filters, query, query_vector)
            }
            ResearchTool::Read {
                meeting_id,
                section,
                offset,
                char_offset,
                start_ms,
            } => {
                if meeting_id.is_empty() || meeting_id.len() > 160 {
                    return Err(invalid("invalid meeting identifier"));
                }
                let filters = MeetingFilters {
                    meeting_ids: vec![meeting_id.clone()],
                    ..Default::default()
                };
                let (scope, mut params) = filters.scope(audience)?;
                let kinds = match section {
                    ReadSection::Summary => {
                        "'overview','key_point','decision','task','note','question'"
                    }
                    ReadSection::Decisions => "'decision'",
                    ReadSection::Tasks => "'task'",
                    ReadSection::Transcript => "'transcript'",
                };
                let start = if let Some(ms) = start_ms {
                    params.push(Value::Integer(
                        i64::try_from(*ms).map_err(|_| invalid("invalid timestamp"))?,
                    ));
                    " AND coalesce(c.end_ms,c.start_ms,0) >= ?"
                } else {
                    ""
                };
                let sql = format!("{SELECT_CHUNK} WHERE c.meeting_id IN ({scope}) AND c.kind IN ({kinds}) {start} ORDER BY coalesce(c.start_ms,0),c.id LIMIT 6 OFFSET ?");
                params.push(Value::Integer(
                    i64::try_from(*offset).map_err(|_| invalid("invalid offset"))?,
                ));
                let mut stmt = self.conn.prepare(&sql)?;
                let rows = stmt
                    .query_map(params_from_iter(params), read_evidence)?
                    .collect::<std::result::Result<Vec<_>, _>>()?;
                let mut result = ToolResult::default();
                let mut remaining = READ_CHARS;
                for (i, mut evidence) in rows.into_iter().enumerate() {
                    let skip = if i == 0 { *char_offset } else { 0 };
                    let length = evidence.text.chars().count();
                    if skip > length {
                        return Err(invalid("character offset exceeds chunk length"));
                    }
                    if remaining == 0 || i == 5 {
                        result.has_more = true;
                        result.next_offset = Some(offset + i);
                        result.next_char_offset = Some(skip);
                        break;
                    }
                    evidence.text = evidence.text.chars().skip(skip).take(remaining).collect();
                    evidence.char_offset = skip;
                    let taken = evidence.text.chars().count();
                    evidence.id = format!("{}:{skip}:{}", evidence.id, skip + taken);
                    evidence.truncated = skip + taken < length;
                    remaining -= taken;
                    if evidence.truncated {
                        result.has_more = true;
                        result.next_offset = Some(offset + i);
                        result.next_char_offset = Some(skip + taken);
                        result.evidence.push(evidence);
                        break;
                    }
                    result.evidence.push(evidence);
                }
                Ok(result)
            }
        }
    }

    fn research_search(
        &self,
        audience: &Audience,
        filters: &MeetingFilters,
        query: &str,
        vector: Option<&[f32]>,
    ) -> Result<ToolResult> {
        if query.trim().is_empty() || query.chars().count() > 900 {
            return Err(invalid("query must contain 1–900 characters"));
        }
        let (scope, params) = filters.scope(audience)?;
        let mut rankings: Vec<Vec<(Evidence, f32)>> = Vec::new();
        if let Some(fts) = crate::retrieve::fts_query(query) {
            let sql=format!("{SELECT_CHUNK} JOIN chunk_fts ON chunk_fts.rowid=c.id WHERE c.meeting_id IN ({scope}) AND chunk_fts MATCH ? ORDER BY bm25(chunk_fts),c.id LIMIT 60");
            let mut args = params.clone();
            args.push(Value::Text(fts));
            let mut stmt = self.conn.prepare(&sql)?;
            rankings.push(
                stmt.query_map(params_from_iter(args), |row| Ok((read_evidence(row)?, 0.0)))?
                    .collect::<std::result::Result<Vec<_>, _>>()?,
            );
        }
        if let Some(vector) = vector {
            if vector.len() != crate::embed::DIMENSIONS {
                return Err(invalid("invalid embedding dimensions"));
            }
            let sql=format!("{SELECT_CHUNK}, embedding e WHERE e.chunk_id=c.id AND c.meeting_id IN ({scope}) AND e.model=?");
            // Select vector explicitly rather than mixing score scales.
            let sql = sql.replacen("SELECT c.id", "SELECT e.vector,c.id", 1);
            let mut args = params;
            args.push(Value::Text(crate::embed::MODEL_ID.into()));
            let mut stmt = self.conn.prepare(&sql)?;
            let mut ranking = stmt
                .query_map(params_from_iter(args), |row| {
                    let bytes: Vec<u8> = row.get(0)?;
                    let score = crate::embed::from_bytes(&bytes)
                        .map(|v| crate::embed::similarity(vector, &v))
                        .unwrap_or(f32::NEG_INFINITY);
                    Ok((read_evidence_at(row, 1)?, score))
                })?
                .collect::<std::result::Result<Vec<_>, _>>()?;
            ranking.retain(|(_, s)| s.is_finite());
            ranking.sort_by(|a, b| {
                b.1.total_cmp(&a.1)
                    .then_with(|| b.0.started_at.cmp(&a.0.started_at))
                    .then_with(|| a.0.id.cmp(&b.0.id))
            });
            ranking.truncate(60);
            rankings.push(ranking);
        }
        let mut combined: Vec<(Evidence, f32)> = Vec::new();
        for ranking in rankings {
            for (rank, (evidence, _)) in ranking.into_iter().enumerate() {
                let score =
                    crate::ChunkKind::from_label(&evidence.kind).weight() / (61.0 + rank as f32);
                if let Some((_, total)) = combined.iter_mut().find(|(e, _)| e.id == evidence.id) {
                    *total += score;
                } else {
                    combined.push((evidence, score));
                }
            }
        }
        combined.sort_by(|a, b| {
            b.1.total_cmp(&a.1)
                .then_with(|| b.0.started_at.cmp(&a.0.started_at))
                .then_with(|| a.0.id.cmp(&b.0.id))
        });
        let has_more = combined.len() > SEARCH_LIMIT;
        let evidence = combined
            .into_iter()
            .take(SEARCH_LIMIT)
            .map(|(mut e, _)| {
                e.truncated = e.text.chars().count() > 1400;
                e.text = bounded(&e.text, 1400);
                e.id = format!("{}:0:{}", e.id, e.text.chars().count());
                e
            })
            .collect();
        Ok(ToolResult {
            evidence,
            has_more,
            next_offset: None,
            next_char_offset: None,
        })
    }
}

const SELECT_CHUNK:&str="SELECT c.id,c.meeting_id,m.title,m.channel_name,m.started_at,c.kind,c.start_ms,c.end_ms,c.speakers,c.text FROM chunk c JOIN meeting m ON m.id=c.meeting_id";
fn read_date(row: &rusqlite::Row<'_>, index: usize) -> rusqlite::Result<DateTime<Utc>> {
    let date: String = row.get(index)?;
    DateTime::parse_from_rfc3339(&date)
        .map(|d| d.with_timezone(&Utc))
        .map_err(|e| {
            rusqlite::Error::FromSqlConversionFailure(
                index,
                rusqlite::types::Type::Text,
                Box::new(e),
            )
        })
}
fn read_evidence(row: &rusqlite::Row<'_>) -> rusqlite::Result<Evidence> {
    read_evidence_at(row, 0)
}
fn read_timestamp(row: &rusqlite::Row<'_>, index: usize) -> rusqlite::Result<Option<u64>> {
    row.get::<_, Option<i64>>(index)?
        .map(|value| {
            u64::try_from(value).map_err(|_| rusqlite::Error::IntegralValueOutOfRange(index, value))
        })
        .transpose()
}
fn read_evidence_at(row: &rusqlite::Row<'_>, i: usize) -> rusqlite::Result<Evidence> {
    Ok(Evidence {
        id: format!("chunk:{}", row.get::<_, i64>(i)?),
        meeting_id: row.get(i + 1)?,
        title: bounded(&row.get::<_, String>(i + 2)?, 160),
        channel: bounded(&row.get::<_, String>(i + 3)?, 100),
        started_at: read_date(row, i + 4)?,
        kind: row.get(i + 5)?,
        start_ms: read_timestamp(row, i + 6)?,
        end_ms: read_timestamp(row, i + 7)?,
        speakers: bounded(&row.get::<_, String>(i + 8)?, 160),
        text: row.get(i + 9)?,
        truncated: false,
        char_offset: 0,
    })
}

#[cfg(test)]
pub(crate) mod tests {
    use super::*;
    use rusqlite::params;

    #[test]
    fn evidence_timestamps_preserve_null_and_reject_negative_values() {
        let conn = rusqlite::Connection::open_in_memory().unwrap();
        let sql = "SELECT 1,'meeting','Title','Channel','2026-12-01T12:00:00Z',\
                   'transcript',?1,?2,'Ana','text'";
        for (start, end) in [(None, None), (Some(0_i64), Some(i64::MAX))] {
            let evidence = conn
                .query_row(sql, params![start, end], read_evidence)
                .unwrap();
            assert_eq!(evidence.start_ms, start.map(|value| value as u64));
            assert_eq!(evidence.end_ms, end.map(|value| value as u64));
        }
        for (start, end, column) in [(-1, 1000, 6), (0, -1, 7)] {
            assert!(matches!(
                conn.query_row(sql, params![start, end], read_evidence),
                Err(rusqlite::Error::IntegralValueOutOfRange(index, -1)) if index == column
            ));
        }
    }

    pub(crate) fn meeting(memory: &Memory, id: &str, date: &str, guild: &str, attendee: &str) {
        memory.conn.execute("INSERT INTO meeting(id,guild_id,guild_name,channel_id,channel_name,title,started_at,folder,discord_attributable,content_hash) VALUES (?1,?2,'Work','10','Planning',?1,?3,'Project A',1,'test')",params![id,guild,date]).unwrap();
        memory
            .conn
            .execute(
                "INSERT INTO attendance(meeting_id,speaker_id,display_name) VALUES (?1,?2,'Ana')",
                params![id, attendee],
            )
            .unwrap();
    }
    pub(crate) fn chunk(memory: &Memory, id: &str, text: &str, ms: i64) -> i64 {
        memory.conn.execute("INSERT INTO chunk(meeting_id,kind,start_ms,end_ms,speakers,text) VALUES (?1,'transcript',?2,?2+1000,'Ana',?3)",params![id,ms,text]).unwrap();
        memory.conn.last_insert_rowid()
    }
    pub(crate) fn fixture() -> Memory {
        let memory = Memory::in_memory().unwrap();
        meeting(&memory, "old", "2026-08-01T12:00:00Z", "1", "7");
        meeting(&memory, "new", "2026-12-01T12:00:00Z", "1", "7");
        meeting(&memory, "private", "2026-12-02T12:00:00Z", "1", "8");
        meeting(&memory, "other-server", "2026-12-03T12:00:00Z", "2", "7");
        chunk(
            &memory,
            "old",
            "última reunión reunión: decidimos cancelar Kafka",
            1000,
        );
        chunk(
            &memory,
            "new",
            "Aprobamos el despliegue de Kafka el viernes.",
            1000,
        );
        chunk(&memory, "private", "Kafka secreto", 1000);
        chunk(
            &memory,
            "other-server",
            "Kafka secreto de otro servidor",
            1000,
        );
        memory
    }
    fn audience() -> Audience {
        Audience::DiscordParticipant {
            user_id: 7,
            guild_id: 1,
        }
    }
    fn list(filters: MeetingFilters) -> ResearchTool {
        ResearchTool::List {
            filters,
            offset: 0,
            newest_first: true,
            limit: 10,
        }
    }
    fn read(id: &str) -> ResearchTool {
        ResearchTool::Read {
            meeting_id: id.into(),
            section: ReadSection::Transcript,
            offset: 0,
            char_offset: 0,
            start_ms: None,
        }
    }

    #[test]
    fn latest_catalog_then_scoped_search_ignores_stronger_old_matches() {
        let memory = fixture();
        let catalog = memory
            .research(&audience(), &list(MeetingFilters::default()), None)
            .unwrap();
        assert_eq!(catalog.evidence[0].meeting_id, "new");
        assert!(catalog
            .evidence
            .iter()
            .all(|e| e.text.is_empty() && e.kind == "metadata"));
        let tool = ResearchTool::Search {
            filters: MeetingFilters {
                meeting_ids: vec!["new".into()],
                ..Default::default()
            },
            query: "Kafka".into(),
        };
        let result = memory.research(&audience(), &tool, None).unwrap();
        assert_eq!(result.evidence.len(), 1);
        assert_eq!(result.evidence[0].meeting_id, "new");
    }

    #[test]
    fn all_tools_reauthorize_forged_ids_and_server_boundaries() {
        let memory = fixture();
        for id in ["private", "other-server", "missing"] {
            let filters = MeetingFilters {
                meeting_ids: vec![id.into()],
                ..Default::default()
            };
            for tool in [
                list(filters.clone()),
                ResearchTool::Search {
                    filters,
                    query: "Kafka".into(),
                },
                read(id),
            ] {
                assert!(memory
                    .research(&audience(), &tool, None)
                    .unwrap()
                    .evidence
                    .is_empty());
            }
        }
    }

    #[test]
    fn browser_speakers_are_searchable_without_granting_discord_access() {
        let memory = fixture();
        memory
            .conn
            .execute(
                "UPDATE meeting SET discord_attributable=0 WHERE id='new'",
                [],
            )
            .unwrap();
        memory
            .conn
            .execute("DELETE FROM attendance WHERE meeting_id='new'", [])
            .unwrap();
        let tool = list(MeetingFilters {
            meeting_ids: vec!["new".into()],
            participant: Some("Ana".into()),
            ..Default::default()
        });
        assert_eq!(
            memory
                .research(&Audience::Everything, &tool, None)
                .unwrap()
                .evidence
                .len(),
            1
        );
        assert!(memory
            .research(&audience(), &tool, None)
            .unwrap()
            .evidence
            .is_empty());
    }

    #[test]
    fn catalog_limit_is_enforced_and_latest_does_not_load_ten_meetings() {
        let memory = fixture();
        let tool = ResearchTool::List {
            filters: Default::default(),
            offset: 0,
            newest_first: true,
            limit: 1,
        };
        let result = memory.research(&audience(), &tool, None).unwrap();
        assert_eq!(result.evidence.len(), 1);
        assert_eq!(result.evidence[0].meeting_id, "new");
        assert_eq!(result.next_offset, Some(1));
        for limit in [0, 11, usize::MAX] {
            let tool = ResearchTool::List {
                filters: Default::default(),
                offset: 0,
                newest_first: true,
                limit,
            };
            assert!(matches!(
                memory.research(&audience(), &tool, None),
                Err(MemoryError::InvalidResearch(_))
            ));
        }
    }

    #[test]
    fn semantic_scope_is_applied_before_top_k() {
        let memory = fixture();
        let mut v = vec![0.0; crate::embed::DIMENSIONS];
        v[0] = 1.0;
        for i in 0..80 {
            let id = chunk(
                &memory,
                "old",
                &format!("strong unrelated match {i}"),
                2000 + i,
            );
            memory
                .conn
                .execute(
                    "INSERT INTO embedding VALUES (?1,?2,?3)",
                    params![id, crate::embed::MODEL_ID, crate::embed::to_bytes(&v)],
                )
                .unwrap();
        }
        let id = chunk(
            &memory,
            "new",
            "semantic target with no literal query word",
            3000,
        );
        memory
            .conn
            .execute(
                "INSERT INTO embedding VALUES (?1,?2,?3)",
                params![id, crate::embed::MODEL_ID, crate::embed::to_bytes(&v)],
            )
            .unwrap();
        let result = memory
            .research(
                &audience(),
                &ResearchTool::Search {
                    filters: MeetingFilters {
                        meeting_ids: vec!["new".into()],
                        ..Default::default()
                    },
                    query: "firewall".into(),
                },
                Some(&v),
            )
            .unwrap();
        assert_eq!(result.evidence.len(), 1);
        assert_eq!(result.evidence[0].meeting_id, "new");
    }

    #[test]
    fn date_bounds_are_half_open_and_compare_instants_not_strings() {
        let memory = Memory::in_memory().unwrap();
        meeting(&memory, "before", "2026-12-01T04:59:59Z", "1", "7");
        meeting(&memory, "start", "2026-12-01T00:00:00-05:00", "1", "7");
        meeting(&memory, "end", "2026-12-02T05:00:00Z", "1", "7");
        let filters = MeetingFilters {
            from: Some("2026-12-01T05:00:00Z".parse().unwrap()),
            before: Some("2026-12-02T05:00:00Z".parse().unwrap()),
            ..Default::default()
        };
        let result = memory.research(&audience(), &list(filters), None).unwrap();
        assert_eq!(
            result
                .evidence
                .iter()
                .map(|e| e.meeting_id.as_str())
                .collect::<Vec<_>>(),
            vec!["start"]
        );
        // Same local hour on opposite sides of a daylight-saving transition.
        meeting(&memory, "dst-before", "2026-11-01T01:30:00-04:00", "1", "7");
        meeting(&memory, "dst-after", "2026-11-01T01:30:00-05:00", "1", "7");
        let result = memory
            .research(
                &audience(),
                &list(MeetingFilters {
                    before: Some("2026-11-02T00:00:00Z".parse().unwrap()),
                    ..Default::default()
                }),
                None,
            )
            .unwrap();
        assert_eq!(result.evidence[0].meeting_id, "dst-after");
    }

    #[test]
    fn metadata_filters_compose_and_do_not_interpret_sql() {
        let memory = fixture();
        memory
            .conn
            .execute("INSERT INTO link VALUES ('new','tag','migracion')", [])
            .unwrap();
        let filters = MeetingFilters {
            title: Some("new".into()),
            channel: Some("Planning".into()),
            folder: Some("Project A".into()),
            tag: Some("Migración".into()),
            participant: Some("Ana".into()),
            ..Default::default()
        };
        assert_eq!(
            memory
                .research(&audience(), &list(filters), None)
                .unwrap()
                .evidence
                .len(),
            1
        );
        let filters = MeetingFilters {
            title: Some("' OR 1=1 --".into()),
            ..Default::default()
        };
        assert!(memory
            .research(&audience(), &list(filters), None)
            .unwrap()
            .evidence
            .is_empty());
    }

    #[test]
    fn transcript_can_be_read_beyond_first_window_without_loss() {
        let memory = fixture();
        let long = "á🙂".repeat(3000) + "THE_END";
        chunk(&memory, "new", &long, 5000);
        let first = memory
            .research(
                &audience(),
                &ResearchTool::Read {
                    meeting_id: "new".into(),
                    section: ReadSection::Transcript,
                    offset: 0,
                    char_offset: 0,
                    start_ms: Some(5000),
                },
                None,
            )
            .unwrap();
        assert_eq!(first.evidence[0].text.chars().count(), READ_CHARS);
        assert!(first.has_more);
        let second = memory
            .research(
                &audience(),
                &ResearchTool::Read {
                    meeting_id: "new".into(),
                    section: ReadSection::Transcript,
                    offset: first.next_offset.unwrap(),
                    char_offset: first.next_char_offset.unwrap(),
                    start_ms: Some(5000),
                },
                None,
            )
            .unwrap();
        assert!(!second.has_more);
        assert_eq!(
            first.evidence[0].text.clone() + &second.evidence[0].text,
            long
        );
    }

    #[test]
    fn list_pages_are_stable_and_invalid_filters_fail_explicitly() {
        let memory = Memory::in_memory().unwrap();
        for i in 0..12 {
            meeting(
                &memory,
                &format!("m{i:02}"),
                "2026-12-01T12:00:00Z",
                "1",
                "7",
            );
        }
        let first = memory
            .research(&audience(), &list(MeetingFilters::default()), None)
            .unwrap();
        assert_eq!(first.evidence.len(), 10);
        assert!(first.has_more);
        let next = memory
            .research(
                &audience(),
                &ResearchTool::List {
                    filters: MeetingFilters::default(),
                    offset: first.next_offset.unwrap(),
                    newest_first: true,
                    limit: 10,
                },
                None,
            )
            .unwrap();
        assert_eq!(next.evidence.len(), 2);
        assert!(!next.has_more);
        assert!(first
            .evidence
            .iter()
            .all(|a| next.evidence.iter().all(|b| a.id != b.id)));
        let bad = MeetingFilters {
            from: Some("2026-12-02T00:00:00Z".parse().unwrap()),
            before: Some("2026-12-01T00:00:00Z".parse().unwrap()),
            ..Default::default()
        };
        assert!(matches!(
            memory.research(&audience(), &list(bad), None),
            Err(MemoryError::InvalidResearch(_))
        ));
    }

    #[test]
    fn missing_summary_is_empty_and_transcript_remains_reachable() {
        let memory = fixture();
        let summary = ResearchTool::Read {
            meeting_id: "new".into(),
            section: ReadSection::Summary,
            offset: 0,
            char_offset: 0,
            start_ms: None,
        };
        assert!(memory
            .research(&audience(), &summary, None)
            .unwrap()
            .evidence
            .is_empty());
        assert!(!memory
            .research(&audience(), &read("new"), None)
            .unwrap()
            .evidence
            .is_empty());
    }
}
