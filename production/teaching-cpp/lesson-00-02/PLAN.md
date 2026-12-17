# Lesson 0.2 — How do computers follow instructions?

**Status: prototype demo rendered, not a finished production-quality lesson.** Brand and character name are undecided; no claims of visual matching to the video reference are made. Working character: a curious girl with a simple ink face and changeable colored top. Choose a distinct original silhouette and personality. No copying Alan Becker's designs or music.

## Learning outcomes
By the end, a beginner should be able to:
1. Describe a program as instructions for a computing task and explain that execution means running it.
2. Distinguish hardware (CPU, memory, storage, input/output) from software, and understand that an operating system helps programs use hardware.
3. Recognize that processors execute machine instructions and that different instruction-set architectures use different instructions; assembly is a readable representation closely tied to a processor family.
4. Recognize C++ as a higher-level language. A typical C++ build uses a compiler and other build tools to create executable machine code for a target platform. Interpreters are another way to run programs in some language implementations; avoid implying all languages fit only one category.
5. Run a small, real C++ program and distinguish a console message from controlling a real device.
6. Explain portability: source can be written for multiple platforms, but it may need platform-specific builds and changes.

## Proposed story and visual plan
- **The challenge:** A girl wants to turn on a dark workshop light. She asks the computer and nothing happens: the computer needs an implementable program, not an imagined wish. Clarify that a text-output demo does not control the lamp.
- **The physical world:** Cutaway of a colorful desk and computer. The explorer points to storage, RAM, CPU, input and screen. When Run is pressed, a copy of a program is loaded for execution. This is a teaching simplification, not a hardware schematic.
- **The instruction world:** Transition through the screen into a purpose-built animated machine. Meaningful symbolic instruction cards are read by a CPU character. Bits can be shown as a stylistic visual, not random binary presented as the compiled output.
- **Language bridge:** Show the same conceptual job as a higher-level instruction, an architecture-specific assembly representation (label illustration), and machine code (label illustration). Explain compiler/build as a translation pipeline; do not claim any hand-drawn binary is the code actually produced.
- **Real coding:** Return to a readable editor/terminal and type `code/light.cpp`. Show the actual command `g++ -std=c++17 -Wall -Wextra -pedantic light.cpp -o light` and `./light` on a Unix-like system; display the real output `Light on!`. Explain commands differ on other systems. The output doesn't power a bulb.
- **Check understanding:** Pause and ask viewers to change the message and predict the output. Recap the difference between hardware/software, source/machine code, and build/run. Tease the next topic, history of C and C++.

## Audio
The audio folder contains the original female-voice narration used for the prototype, including two additional clips. It needs editorial review and accessible captions. The script is an original conceptual explanation, not copied tutorial prose.

## Production gate
1. Obtain the reference video file or accessible Drive copy, then use the REA and Watch skills for shot-level observations. No silent/failed analysis should be passed off as a complete review.
2. Establish an original character model and real 3D workshop/code-world scenes based on the supplied stills; test outfit swaps and poses. Give the user a representative proof frame and seek feedback before committing to an expensive long render.
3. Create a complete narration and shot-by-shot timing that covers every outcome above. The prototype includes an interpreter explanation, but the material still needs review and improvements before a final lesson.
4. Capture verified real code/terminal output, render animated footage with consistent sound, captions and mixing, then inspect representative frames and the finished video for quality, correctness and teachability.
5. Deliver a separate, uniquely named MP4 in `output/`; preserve existing videos. Save the script, sources, project files and setup notes outside `output/`.

## Source and attribution
Concept reference: https://www.learncpp.com/cpp-tutorial/introduction-to-programming-languages/ . Coding example is independently written for this project. Free access to a source is not a license to copy or rebrand its text/diagrams. Cite sources in the video's description and teaching notes.
