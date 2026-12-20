# Known limitations

- No rendering, renderer adapters, renderer commands, process management, GPU scheduling, cache writes, lock removal or crash recovery. An external workflow supplies files and recorded evidence.
- Fingerprints cover only declared input bytes, paths, segment ID and JSON settings. Executables, dynamically loaded resources, fonts, randomness, environment, time and drivers are not detected unless represented in those fields. Results are not proof of authorship, safety or artistic quality.
- A `reuse-candidate` means the current digest matches the user's record; `verify` checks nonempty content and, if requested, media. Hashes and manifests are not signed. An attacker who can replace both is outside the trust model.
- Files can change between checks or after the program exits. Size and modification time are checked during each hash, but this is not an adversarial filesystem snapshot; concurrent or deliberately concealed changes are not reliably detected.
- Media validation requires local FFmpeg and ffprobe. The whitelist permits local files and pipes and blocks other FFmpeg protocols, but media parsers are not sandboxed. FFmpeg can still read local referenced files. Use trusted media and current tools.
- Video timestamp checking assumes a constant frame rate and may reject legitimate variable-rate material. Audio boundary comparison is not semantic synchronization. No black-frame or frozen-frame detection is included.
- Tests run locally on Windows and WSL, not on an independent machine. CI configuration has not yet run on GitHub. No real-world adoption or performance claims are made.
