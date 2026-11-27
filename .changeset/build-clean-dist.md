---
'@nerdfish/react': patch
'@nerdfish/utils': patch
---

The build now empties `dist` before writing, so files left over from earlier builds are no longer published. `@nerdfish/react`'s `dist` still contained 2025-era bundled dependency copies (including a broken `sonner`) that could shadow the real packages and break imports such as `@nerdfish/react/toast`.
