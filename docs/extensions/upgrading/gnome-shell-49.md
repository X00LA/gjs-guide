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

### Brightness Manager

GNOME Shell 49 includes the new `/misc/brightnessManager.js` file for
monitor brightness management which was previously handled
in gnome-settings-daemon.

The main instances of the brightness manager can be accessed with
`Main.brightnessManager`. The QS brightness slider in `ui/status/brightness.js`
was adjusted accordingly and a `org.gnome.Shell.Brightness` D-Bus interface
was added in `ui/shellDBus.js`.

## GJS

### `Meta`

#### `Meta.LogicalMonitor` and `Meta.Monitor`

`Meta.LogicalMonitor` and `Meta.Monitor` have been added. Their use is rather 
limited at the moment but they are compatible with monitor related functions on
`Meta.Display` via `Meta.LogicalMonitor.get_number`. The monitor related
functions on `Meta.Display` will get phased out in future releases. They can
be accessed via `meta.MonitorManager.get_logical_monitors`,
`meta.MonitorManager.get_monitors`, `Meta.LogicalMonitor.get_monitors` and
`Meta.Backend.get_current_logical_monitor`.

#### `Meta.Backlight`

`Meta.Backlight` has been added. The backlights can be accessed via
`Meta.Monitor.get_backlight` and replace the backlight handling previously done
in gnome-settings-daemon. See the GNOME Shell section for the abstraction
over the backlights.

#### `Meta.Window`

`Meta.Window` removes the `Meta.MaximizeFlags` from the parameters
for `maximize()` and `unmaximize()`. Also `get_maximized()` is removed and
you can use `is_maximized()` instead.

The existing API also moved to:

- `get_maximize_flags()`
- `set_maximize_flags()`
- `set_unmaximize_flags()`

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
