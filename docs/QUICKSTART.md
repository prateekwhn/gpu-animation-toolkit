# Quick start

From the project root run:

```sh
node src/cli.mjs doctor
node demo/run.mjs
npm test
```

The demo prints results for two original text records: both initially match; changing scene A makes only A stale; corrupting A's artifact makes it invalid. It creates a new directory under `demo/runs/` and never invokes a renderer.

For your own files, create a manifest next to all declared inputs and artifacts:

```json
{
  "version": 1,
  "segments": [
    {"id": "scene1", "inputs": ["scene.json", "shared.json"], "settings": {"rendererVersion": "your-version"}}
  ]
}
```

1. Run `node src/cli.mjs plan path/to/job.json` and record the returned `fingerprint`. No artifact is declared yet, so the result is `needs-artifact`.
2. Render separately with your own trusted workflow. Run `node src/cli.mjs check path/to/artifact.mp4` and record the `sha256`. This default checks only nonempty content and its digest.
3. Add `"artifact": {"path":"artifact.mp4", "inputFingerprint":"<fingerprint>", "sha256":"<digest>", "expected":{"media":true}}` to the segment. Replace placeholders with the values you recorded. Artifact and input paths are relative to the manifest directory.
4. Run `node src/cli.mjs plan path/to/job.json` and `node src/cli.mjs verify path/to/job.json`. A matching `plan` result is `reuse-candidate`; `verify` also performs the declared media checks. Exit status 1 from `verify` means at least one item failed.

You are responsible for creating the output, storing the fingerprints, and declaring every dependency and relevant setting. For direct media validation use `node src/cli.mjs check path/to/artifact.mp4 path/to/expected.json`, where the latter contains for example `{"media":true,"width":1920,"height":1080,"frames":300,"fps":"30/1","duration":10,"timestamps":true}`. `audio:true` requires an audio stream; `audioTiming:true` compares reported stream boundaries, not semantic synchronization. Frame timestamps are checked against constant-rate cadence only. Run these commands on trusted files and see [SECURITY.md](../SECURITY.md).
