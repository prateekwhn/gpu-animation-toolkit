# Provenance and licensing

The proposed MIT-licensed files consist of AI-assisted JavaScript source, tests, synthetic text demonstration, documentation and GitHub configuration. They were developed in this workspace using Node.js built-ins and earlier private design knowledge; there is no certified clean-room process. No private animation engines, character assets, media, Windows containment helper or third-party source packages are included in the public file list. No renderer, FFmpeg, browser, Blender or other binary is bundled.

**The maintainer confirmed redistribution rights and authorized release under MIT** for the project-authored files: `src/`, `test/`, `demo/run.mjs`, `README.md`, `docs/`, `CONTRIBUTING.md`, `SECURITY.md`, `CHANGELOG.md`, `package.json`, `.gitignore`, and `.github/`. The MIT license text in `LICENSE` is the standard template; the maintainer confirmed the copyright notice. Pattern matching and this review cannot establish ownership or legal clearance.

Users supply their own Node, FFmpeg and ffprobe. FFmpeg's license depends on how it was built; if binaries are ever distributed, review the exact build, licenses and codec obligations separately. GitHub Actions in the CI workflow are referenced externally and not bundled. This document is an engineering provenance record, not a legal opinion.
