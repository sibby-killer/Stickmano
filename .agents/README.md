# Video research and production skills

These are local copies of the requested upstream skill instructions, supporting files and applicable licenses. See `skill-licenses/SOURCE-REVISIONS.txt` for exact source revisions. The copies include all 13 Three.js skills, Watch, REA Video, Shot Director and Webapp Testing. `SKILL.md` in each skill is the entry point. An agent must explicitly read the relevant skill if its platform does not automatically discover `.agents/skills`; installing these files does not make every AI automatically use them.

## Current workspace

Activate the existing local environment before running tools:

```bash
source .venv/bin/activate
rea-video --lang en --help
python .agents/skills/watch/scripts/setup.py --json
```

The REA Video base package, yt-dlp and Python Playwright were installed in `.venv`; FFmpeg and FFprobe are linked in `.venv/bin`. The Watch setup uses local analysis, balanced frame selection and captions only (no fallback speech recognition). It does not upload video for AI analysis. REA Video can operate without a cloud vision model; its results need visual review and uncertain conclusions should be labelled. Optional REA audio separation models, OCR and speech recognition were not installed or tested; models may require a download from a host unavailable here. Ask before sending a video to an external model or enabling paid services.

Playwright was smoke-tested against a temporary local Chromium with its required libraries. That browser and system libraries are outside the persisted repository, so another environment may need its own Chromium and OS dependencies. Network restrictions also may prevent downloading videos directly from YouTube; an uploaded file or connected Drive can be used instead.

## Rebuilding the environment

`.venv` and the existing Node dependencies are ignored, so they may not survive a fresh checkout. Recreate them as appropriate for the operating system. On Linux with Python 3.10+ and FFmpeg/FFprobe already installed:

```bash
python3 -m venv .venv
.venv/bin/python -m pip install \
  'rea-video @ git+https://github.com/JuneYaooo/rea-video.git@d209d14f9bbe7bdced321b2fa5ef58eb7652381c' \
  yt-dlp playwright
source .venv/bin/activate
python .agents/skills/watch/scripts/setup.py --engine local --backend none --detail balanced
rea-video --lang en --help
python .agents/skills/webapp-testing/scripts/with_server.py --help
```

Install a compatible Playwright browser and system dependencies separately if needed. Avoid running third-party installation scripts blindly; review them first. Do not add credentials or videos to this folder. Three.js guidance can be used with the existing `three.module.js` or an appropriately versioned Three.js project dependency.
