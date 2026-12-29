# whisper-rs-sys 0.15 copies whisper.cpp into OUT_DIR. In SET_ROWS builds
# copy_to_quant.comp includes rte.glsl directly and via generic_binary_head.
# Emitting RoundingModeRTE twice breaks glslc optimization on recent SDKs.
set(rte "${CMAKE_SOURCE_DIR}/ggml/src/ggml-vulkan/vulkan-shaders/rte.glsl")
if(GGML_VULKAN AND EXISTS "${rte}" AND CMAKE_SOURCE_DIR MATCHES "/out/whisper[.]cpp$")
    file(SHA256 "${rte}" digest)
    if(digest STREQUAL "680296cf05fa5fe08a1c5bae0dc39ab5caec19a0aa904449efd5139289e668d2")
        file(READ "${rte}" source)
        file(WRITE "${rte}" "#ifndef GGML_RTE_INCLUDED\n#define GGML_RTE_INCLUDED\n${source}\n#endif\n")
    endif()
endif()
