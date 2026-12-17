# Lesson 0.2 — Documentary production plan

**Status:** planning; no documentary video or working documentary renderer has been produced yet. The previous 3:47 prototype in `output/04-cpp-introduction-demo.mp4` is not the requested result and must not be represented as such.

## Inputs and rights
The user's attached text contains the LearnCpp.com lesson 0.2, plus the user's own production instructions. Preserve it locally as `user-supplied-source.txt` (excluded from Git); keep the full script's coverage, with the user's own story and visuals. Credit the source, https://www.learncpp.com/cpp-tutorial/introduction-to-programming-languages/ . No claim that the article is open source or that rebranding its text changes its authorship. User supplied one complete video (Alan Becker's Animation vs. Coding) and the separate `stickman-3d-style` reference pack with 21 stills. A second complete reference video was not identified. Sampled reference observations and limits: `../lesson-00-02/reference-analysis/observations.md`.

## Duration and scope
The lesson text is about 2,400 words, roughly 16–20 minutes at 120–150 words per minute before pauses. Actual runtime must be derived from completed narration, not guessed. The speech tool has a 1,500-character call limit and a 10-clip-per-turn limit; a verbatim narration requires at least 11 chunks for this source. Do not silently cut material and claim the complete script was used. The user wants a full moving animated video, not a still image or a slideshow.

## Cast and staging
An original recurring bean-head student in a changeable top, built as rigged flat ink artwork positioned in 3D. In the studio she faces the monitor from behind or in profile, never the camera. She moves between machines with clear hand and eye targets. Connect 3D zones: (A) lived-in inventor's desk, (B) computer cutaway and hardware room, (C) machine-code/assembler foundry, (D) high-level compiler line, plus a platform/portability branch. All are procedural textured geometry with practical lights, foreground occluders, depth, and physically located code/information displays.

## Editorial sequence (not yet frame-timed)
| Beat | Speed | Learning point / visual | Camera and acting |
|---|---|---|---|
| 1 | FAST | Dim desk, a desired result does not happen until instructions are issued. | OTS typing → push through illuminated monitor; explorer stays focused on screen. |
| 2 | MEDIUM | What programs, programming and execution mean. | Follow a physical instruction ribbon through the room; the girl follows and pulls the run lever. |
| 3 | SLOW | Hardware: CPU, memory, input/output and persistent storage; software contrasted. | Glide along a cutaway; labeled physical modules light in sequence while she points to each. |
| 4 | MEDIUM | Operating system services, platforms, portability and porting. | A parts tray moves across two differently keyed stations, with a physical adapter indicating modification. |
| 5 | FAST → SLOW | Bits, CPU instruction set and architecture families. | Dive into processor; reveal two different instruction gates, then hold on illustrative binary tiles. |
| 6 | SLOW | Assembly, registers and assemblers. Explain `mov al, 0x61` as x86-specific and distinguish an illustrative visualization from actual binary. | The girl lays a labeled card on a brass glass console; the assembler stamps a corresponding machine instruction. |
| 7 | MEDIUM | Low-level trade-offs, architecture dependence and performance caveats. | Compare time/complexity of physical instruction chains; no blanket promise that manual assembly is always faster. |
| 8 | FAST → SLOW | High-level languages and how C++ source is compiled into a target executable. | A scroll feeds a scanning foundry conveyor; code and binary blocks are diegetic, not generic flat UI. |
| 9 | SLOW | Compiler vs interpreter; implementations may combine techniques. | Two clearly labeled paths process identical instructions; hold for comprehension rather than oversimplifying. |
| 10 | SLOW | Abstraction and assignment. | A tagged canister stores a value; show `a = 97;` as a statement only after the variable is declared, e.g. `int a = 0; a = 97;`. |
| 11 | MEDIUM | Portability limits: OS features, libraries, extensions and implementation-defined behavior. | A model travels through differently shaped target gates; visibly swap required adapters. |
| 12 | SLOW | High-level readability and capabilities, learner recap. | Show code and outcome on physical blueprint table, finish with comprehension questions. |

## Production gates
1. Record the full narration (or explicitly agree an abridgment); record exact clip boundaries and total duration. Select and document the existing female voice. Supply properly synced captions outside the scene where accessible as an optional separate subtitle track, not bottom white banners.
2. Construct and inspect actual moving 3D shots for every zone. Required: detailed paint textures, loaded prop geometry, silhouette/acting in profile, diegetic text, lighting, DOF, continuous or deliberately cut motion, token-level highlights. Film must not rely on stills.
3. Verify C++ and assembly examples against the real toolchain, label illustrations, and avoid inventing machine code.
4. Build a time-coded shot list from actual audio and an original music/foley mix. Check voice intelligibility and measure the -6 dB music-to-voice RMS target rather than assuming it.
5. Render real 1920×1080, 30 unique frames per second, report completed and remaining frames as requested. Review representative moving footage, synchronized code, audio, cuts, and final MP4 duration. Preserve all existing outputs.

## Known constraints
The complete REA pass was killed for memory; a shorter pass and sampled-frame visual review were completed. Browser and ffmpeg dependencies previously installed under `/tmp` are ephemeral. A working cinematic 1920×1080 long-form engine still needs to be built and proven; the existing demo renderer is intentionally not compliant with this new skill and must not be reused unchanged.
