# GPU Animation Toolkit — validation alpha

`v0.1.0-alpha.1` is a **read-only local artifact-validation and dependency-planning experiment**. It hashes declared inputs, compares previously recorded fingerprints and artifact digests, and optionally asks locally installed FFmpeg tools to decode media. It helps identify artifacts that may need attention; it does not decide creative correctness.

This narrowed alpha **does not launch renderer commands, rerender scenes, write caches, manage processes, acquire or remove locks, or perform automatic recovery**. It does not use or require a GPU. Render with your own tools and keep your own trusted records. A `reuse-candidate` is only a match against declared data; run `verify` for optional media validation, and do not use either result as proof that undeclared inputs are unchanged.

## Try it

Requirements: Node.js 22 or newer. FFmpeg and ffprobe on `PATH` are optional for plain file hashing and required for media validation.

```sh
node src/cli.mjs doctor
node demo/run.mjs
npm test
```

The demo creates isolated, original text fixtures under `demo/runs/`; it shows matching records, one changed input and one corrupted artifact. It does not render animation. For your own manifest and media use the [quick start](docs/QUICKSTART.md).

## Safety and limitations

Use trusted manifests, media, tools and storage. The program reads declared files; it can start `ffprobe` and `ffmpeg` for explicit media checks, but never executes commands from a manifest. FFmpeg media parsing is not sandboxed, and a protocol allowlist is not a full security boundary. Paths in manifests must resolve to regular files under the manifest directory; this is not protection against a hostile process changing files concurrently. Outputs and logs may contain sensitive details. See [SECURITY.md](SECURITY.md) and [limitations](docs/LIMITATIONS.md).

The project has no verified hardware encoding, GPU rendering, zero-copy, semantic audio synchronization, automatic cache reuse or crash-recovery capability. The private renderer preview and experimental Windows supervisor are not part of this alpha.
