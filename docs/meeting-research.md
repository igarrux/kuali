# Bounded meeting research

Meeting questions use a provider-neutral, read-only research loop. The first
model request contains the current question, the asker's identity, a small
conversation history and the host's local clock. It contains no meeting text.
The model returns one typed JSON operation or a final answer. Kuali executes
operations; the model cannot execute SQL or open arbitrary files.

## Operations

- `list`: catalog metadata, chronological order, a requested limit of 1–10 and offset pagination. Filters
  combine with AND: meeting IDs, inclusive `from`, exclusive `before`, title,
  channel, folder, tag and participant. Date comparisons use instants rather
  than RFC3339 string ordering. Empty ID lists mean all authorized meetings.
- `search`: lexical and semantic rankings fused within the authorized, filtered
  scope. Filters apply before each top-k selection. Results are leads, not an
  exhaustive inventory. No automatic graph expansion can widen this scope.
- `read`: summary, decisions, tasks or transcript windows for one meeting.
  `offset` selects the chunk; `char_offset` continues an oversized chunk.
  `start_ms` selects transcript windows ending at or after the requested point.
  Continuations preserve the original section and start timestamp.

All operations reapply `Audience`, including reads by ID. Discord remains
restricted to attended, attributable meetings in the current server. Topic
links never grant access. Transcript speakers can be used as participant search
filters for browser meetings but do not change Discord authorization.

The JSON schema is supplied both as structured output and as system text,
because some supported CLI providers and JSON-mode APIs do not enforce schemas.
The same parser validates every provider. Only one protocol repair is allowed;
provider errors propagate without a silent fallback to the old retrieval path.

## Budgets

| Resource | Limit per question/request |
| --- | --- |
| Tool operations, including cache hits | 6 per question |
| Model calls, including final answer and repair | 8 per question |
| Catalog page | 10 meetings |
| Search results | 5 passages, 1,400 characters each |
| Read window | 4,000 text characters |
| Active evidence, including JSON metadata/escaping | 12,000 characters |
| Dynamic model input, including JSON escaping | 24,000 characters |
| History | 3 exchanges, 4,000 serialized characters |
| Model output request | 2,000 tokens |

The static protocol/schema is additional to the dynamic-input budget. Budgets
are characters, not an assertion about identical token counts across providers.
The controller reconstructs each request from active evidence; it never appends
an unbounded tool transcript. Exact duplicate windows are replaced. Contained
windows are replaced by their expanded version. The model can nominate active
IDs to retain; older unselected evidence is evicted first, then selected evidence
if required to respect the hard cap. Evicted IDs cannot be cited.

A per-question cache avoids repeating database/embedding work. Every use is
bracketed by the engine's index-generation and readiness checks. A concurrent
edit or maintenance operation aborts the question rather than reusing stale
results. SQLite locks are never held while awaiting the model.

## Answers and evaluation

Catalog citations establish dates, titles and existence, not meeting agreements.
Content answers require a content citation. Unknown or evicted citations cause
a protocol error. Previous answers resolve references but never become evidence
or automatically join the next search query. Budget exhaustion must be reported
as incomplete research, not as proof that no information exists.

Metrics record operation count, model-call count, context size, elapsed time and termination reason;
normal logs do not contain transcript text or model prompts.

Run deterministic tests:

```sh
cargo test --locked -p kuali-memory --lib
cargo test --locked -p kuali-engine --lib
```

Optional live evaluation uses the configured provider and opens the existing
local index **read-only**. It checks latest-meeting dates, previous-meeting
comparison and a short content answer, printing only metrics and date diagnostics:

```sh
cargo test --locked -p kuali-memory live_research_uses_latest_local_meetings -- --ignored --nocapture
```

No embedding-model change, complete reindex, credentials migration or UI wire
format change is required. Publication/release is a separate operation.
