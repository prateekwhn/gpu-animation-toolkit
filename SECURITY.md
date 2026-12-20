# Security

The alpha does not execute renderer commands from manifests and does not remove locks. It reads local files and, when requested, runs the locally installed `ffprobe` and `ffmpeg` executables. Only use trusted executables, media, manifests and storage. FFmpeg parsing is not sandboxed; the local-file/pipe protocol allowlist is defense in depth, not isolation. Avoid running checks on attacker-controlled files or a filesystem another user can modify during verification.

Do not place credentials or private details in manifests, examples, terminal output or issue reports. SHA-256 checks compare bytes against user-provided records; they do not authenticate the records. Updates to media tools are the user's responsibility.

## Reporting

Please use “Report a vulnerability” under [GitHub security advisories](https://github.com/prateekwhn/gpu-animation-toolkit/security/advisories) rather than a public issue. The repository owner enabled private reporting during the alpha review. Do not submit credentials or private assets in a report.
