# mac-postinstall-setup-script

To install dependencies:

```bash
bun install
```

To run:

```bash
bun run index.ts
```

Config (src/config.ts):
- Each app supports either `filename` (script module exporting `run`) or `command` (shell command).

This project was created using `bun init` in bun v1.3.9. [Bun](https://bun.com) is a fast all-in-one JavaScript runtime.
