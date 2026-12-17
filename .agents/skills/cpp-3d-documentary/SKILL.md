---
name: cpp-3d-documentary
description: Creates long-form 16:9 (1920x1080) 3D animated C/C++ explainer videos with flat 2D bean-head characters inside rich, multi-zone 3D worlds, organic fast-to-slow pacing curves, and tactile 3D props instead of flat web UI panels.
---

# C/C++ 3D Documentary Explainer: Long-Form Engine

## Core Aesthetic & Anti-AI Rules (Mandatory)
1. **16:9 Widescreen Cinema (`1920x1080`, 30 fps):** Render in full horizontal widescreen with cinematic depth-of-field (`cInf`), warm/cool lighting contrast, and layered foreground/midground/background depth.
2. **Ban the "Website / Slide Deck" Look:**
   - NEVER render flat browser windows (`red/yellow/green dots`), static dark-mode rectangle popups, or bottom white subtitle banners.
   - All text, code, and diagrams must be **diegetic 3D objects** built into the world: glowing etched glass holo-slates mounted on brass arms, ticker-tape ribbons feeding into a machine, illuminated vacuum tubes, or physical memory lockers with sliding doors.
3. **Rich, Handcrafted 3D Assets (`paint.js` + Layered Primitives):**
   - Never leave empty walls or bare floors. Populate every zone with multi-part 3D props: stacked books, tangled copper cables, desk lamps casting warm pools of light, gauges, levers, conveyor rollers, and background silhouettes.
   - Use custom painted textures (`paint.js` with grain, edge wear, wood seams, brushed metal) so surfaces look tactile and illustrated, never flat solid hex colors.
4. **Zero Fourth-Wall Staring:** Characters exist inside the 3D space. Pose them in three-quarter, side-profile, or over-the-shoulder angles—walking between stations, pulling heavy switches, leaning in to inspect a glowing C++ line, or reacting to a machine malfunction.

## Human Pacing Curve (Fast vs. Slow Rhythm)
A real editor varies speed based on cognitive load. Do NOT use uniform 2-second cuts or static 20-second holds:
- **FAST BEATS (1.5–3s, `easeOut` whips & dive-ins):** Use fast camera swoops and rapid cuts during **hooks, cause-and-effect chains, and environment transitions** (e.g., diving through a monitor bezel into the CPU foundry).
- **MEDIUM BEATS (4–7s, `smootherstep` glides):** Use gentle, continuous camera orbits and dolly creeps during **story setup and character actions**.
- **SLOW BEATS (8–15s, micro-drift + progressive focus):** When explaining **actual C++ syntax or memory logic**, slow the camera to a subtle breathing drift (`camFromKeys` with tiny delta) and hold on the diegetic code slate while individual tokens illuminate line-by-line in sync with the narrator.

## Stage 1 & 2: Script & Editorial Beat Sheet (`work/PLAN.md`)
- Break the voiceover into **Editorial Beats**, tagging every shot with its pacing speed: `[FAST-TRANSITION]`, `[MEDIUM-STORY]`, or `[SLOW-TEACH]`.
- **Visual Metaphor First:** Translate abstract C++ concepts into physical machinery before showing syntax (e.g., a `variable` is a labeled brass pneumatic canister; a `compiler` is an assembly line translating blueprint scrolls into stamped gold punch-cards).

## Stage 3: World & Motion Execution (`web/main.js`, `roman.js`, `motion.js`)
- **Multi-Zone Stage Design:** Build 3–4 distinct, interconnected 3D environments per lesson (e.g., *Zone 1: Cluttered Inventor's Study* → *Zone 2: The Preprocessor Sorting Room* → *Zone 3: The Compiler Foundry* → *Zone 4: The CPU Execution Core*).
- **Organic Camera Physics (`motion.js`):** Chain camera moves using Catmull-Rom `path` splines with natural ease-in/ease-out acceleration curves. Add subtle handheld breathing on close-ups and weighted camera shake (`7-frame flip-shake`) only when heavy machinery clanks or fails.
- **Audio Mix (`mix.py`):** Music bed at 50% of voice RMS (−6 dB), swelling subtly during `[FAST-TRANSITION]` moments and dipping under `[SLOW-TEACH]` explanations. Layer rich, grounded foley SFX (mechanical clicks, electric hums, paper rustles, pneumatic hisses).

## User's current application
- Use their attached lesson 0.2 text as the source script; walk the viewer from scene to scene and retain the lesson's topic coverage. Do not silently present abridged notes as the full script. The source includes material from LearnCpp.com, so keep attribution and do not represent that article as our own original writing.
- Story examples requested: over-the-shoulder desk-to-code shot; a dive through the screen into a compiler factory with input, scanner and output; side-angle hologram with memory blocks and pointers (clearly mark pointers as a preview if introduced before their dedicated lesson).
- The only complete video reference currently provided is `Animation vs. Coding`; the `stickman-3d-style` pack also has 21 still references from two clips. Do not claim either of those original clips was analyzed as a video.
- Keep prior outputs; name new deliverables uniquely. When rendering, monitor progress and report completed and remaining frames. Never claim features were implemented without validating them.
