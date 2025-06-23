---
title: Port Extensions to GNOME Shell 49
---
# Port Extensions to GNOME Shell 49

## Metadata

::: tip
There were no relevant changes to `metadata.json` in GNOME 49.
:::

## Extension

::: tip
There were no relevant changes to `extension.js` in GNOME 49.
:::

## Preferences

::: tip
There were no relevant changes to `prefs.js` in GNOME 49.
:::

## GNOME Shell


## GJS


## Extension Tools

`gnome-extensions` added the `upload` command to ease the upload process to EGO:

```bash
gnome-extensions upload --accept-tos
```

You can then enter your EGO username and password. If you are using it in CI,
you can use the `--user`, `--password` or `--password-file` options.

Please take measures to avoid exposing your password. Using the password in
a command option risks exposing it in logs, the environment or the filesystem.

You can read more about the `upload` command
in the manual (`man gnome-extensions`).
