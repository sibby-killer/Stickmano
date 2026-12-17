# Lesson 0.2 two-minute review test

This procedural Three.js test is a draft, not an audiovisual match to the supplied videos. It uses the user's chosen female English voice, an original cartoon explorer and schematic 3D workshop/computer interiors. It deliberately covers only the lesson's opening, not the complete lesson. The supplied references were sampled, not redistributed; see `work/reference-notes.md`.

LearnCpp lesson attribution: https://www.learncpp.com/cpp-tutorial/introduction-to-programming-languages/ . Narration is an original paraphrase, and the lamp is a fictional illustration, not a claim the shown C++ program controls it. Source program on the glass is a complete minimal `main`.

`render.cjs` needs Puppeteer Core and @sparticuz/chromium at `/tmp/animation-tools`, Chromium shared libraries and ffmpeg at `/tmp/teach-bin/ffmpeg`; these temporary paths must be installed again in a fresh sandbox. Render is 3600 frames at 1920×1080, 30fps. `mux-test.sh` combines the generated audio in narrative order into `output/05-cpp-documentary-test.mp4`. Audio is approximately 111 seconds, intentionally paced across 120 seconds. Inspect full output before delivery.

Known limitations: current sets are procedural and sparse compared to references; no polished acting, no complete diegetic transition, sound design, or full cinematic texture fidelity. The full-lesson video remains unbuilt. Use the test for direction and revisions, not as evidence of finished production.
