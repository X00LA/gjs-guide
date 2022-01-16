---
title: Port Extensions to GNOME Shell 42
---
# Port Extensions to GNOME Shell 42

## metadata.json

GNOME Shell 42 added the support for *"session-modes"* in *metadata.json*.

*"session-modes"* value is array of strings with these possible values:

| Value         | Description                                                                      |
| ------------- | -------------------------------------------------------------------------------- |
| gdm           | Your extension will be enabled in gdm login screen.                              |
| lock-screen   | Your extension getting enabled (or stays enabled) when screen is getting locked. |
| unlock-dialog | Your extension will be enabled (or stays enabled) in unlock dialog.              |
| user          | Your extension will be enabled (or stays enabled) when unlock is happening.      |

For example:

```json
"session-modes":  [ "gdm", "lock-screen", "unlock-dialog", "user" ],
```

*"session-modes"* defaults to *"user"* when it is not presented in *metadata.json*. So you don't need to add *"session-modes"* if you don't need it.

Please note, extensions with *"session-modes"* can only pass the EGO reviews if they meet the review guidelines requirements related to the session modes.
