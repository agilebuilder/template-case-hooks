# template-case-hooks

Template case for hook behavior.

## Covers

- Hook configured in `agilebuilder.yaml`
- Hook skipped unless `--allow-hooks` is provided
- Hook executed in generated target directory
- Hook-generated file can be asserted

## Suggested tests

Default behavior:

```powershell
node dist\cli\index.js create --git-url <clone-url> --target D:\tmp\template-case-hooks-skipped --json
```

Expected: `HOOK_RAN.txt` does not exist and JSON includes `hooksSkipped`.

Allowed behavior:

```powershell
node dist\cli\index.js create --git-url <clone-url> --target D:\tmp\template-case-hooks-allowed --allow-hooks --json
```

Expected: `HOOK_RAN.txt` exists and JSON includes `hooksExecuted`.
