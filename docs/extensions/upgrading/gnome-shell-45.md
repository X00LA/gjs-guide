---
title: Port Extensions to GNOME Shell 45
---

# Port Extensions to GNOME Shell 45

## ESM

GNOME Shell 45 moved to ESM (ECMAScript modules). That means you **MUST** use
the standard `import` instead of using old `imports`.

For example, you can see the difference between the old way and the new ESM way:

-
    ```js
    const GLib = imports.gi.GLib;
    ```

    ```js
    import GLib from 'gi://GLib';
    ```
-
    ```js
    imports.gi.versions.Soup = '3.0';
    const Soup = imports.gi.Soup;
    ```

    ```js
    import Soup from 'gi://Soup?version=3.0';
    ```
-
    ```js
    const Main = imports.ui.main;
    ```

    ```js
    import * as Main from 'resource:///org/gnome/shell/ui/main.js';
    ```
-
    ```js
    const {panel, wm} = imports.ui.main;
    ```

    ```js
    import {panel, wm} from 'resource:///org/gnome/shell/ui/main.js';
    ```
-
    ```js
    const Util = imports.misc.util;
    ```

    ```js
    import * as Util from 'resource:///org/gnome/shell/misc/util.js';
    ```
-
    ```js
    const Me = imports.misc.extensionUtils.getCurrentExtension();
    const MyModule = Me.imports.MyModule;
    ```

    ```js
    import * as MyModule from './MyModule.js';
    ```

The GNOME Shell resource path in `prefs.js` is a little bit different from
`extension.js`.

For example, here we get the `misc.config` module:

In `extension.js`:

```js
import * as Config from 'resource:///org/gnome/shell/misc/config.js';
```

and in `prefs.js` (please note the path is case sensitive):

```js
import * as Config from 'resource:///org/gnome/Shell/Extensions/js/misc/config.js';
```

### `shell-version`

Since ESM files contain `import` and `export` keywords, your extension modules
won't be compatible with older GNOME Shell versions. So you should remove
the old shell versions and only use `45` in `shell-version`.

The good news is that [e.g.o][ego] supports multi versioning. So you can still
send multiple packages with different shell versions.

## `extension.js`

`extension.js` **MUST** export a default class containing `enable()` and `disable()` methods:

@[code js](@src/extensions/upgrading/gnome-shell-45/simpleExtension.js)

## `extensionUtils`

`extensionUtils` no longer contains helper functions extensions usually use.
Instead, you can use `Extension` and `ExtensionBase` properties and methods.

Also `extension` module is offering translation functions (`gettext`, `ngettext`
and `pgettext`).

For example, here we use `getSettings()` and `gettext()`:

@[code js](@src/extensions/upgrading/gnome-shell-45/extension.js)

The properties and methods you can use:

| Property/Method | Output | Description |
| - | - | - |
| `initTranslations()` | `null` | Don't use this method anymore. Only specify `gettext-domain` in `metadata.json`. GNOME Shell can automatically initiate the translation for you when it sees the `gettext-domain` key in `metadata.json`. |
| `getSettings()` | `Gio.Settings` | Still can read `settings-schema` from `metadata.json`. |
| `openPreferences()` | `null` | Opens the preferences window if your extension has one. |
| `uuid` | `string` | uuid value |
| `dir` | `Gio.File` | Extension directory |
| `path` | `string` | Extension path |
| `metadata` | `object` | metadata object from `metadata.json` |

## `prefs.js`

If your extension is using `prefs.js`, you should export a default class
extending `ExtensionPreferences` from the `prefs` module with
`fillPreferencesWindow` method.

All `ExtensionBase`'s properties and methods mentioned before can be used here.

Just like the `extension` module, the `prefs` module is also offering
translation functions.

@[code js](@src/extensions/upgrading/gnome-shell-45/prefs.js)

## `misc.animationUtils`

[misc.animationUtils][animation-utils] is a new module in GNOME Shell 45
that offers some animation convenience tools.

For example, `wiggle()` can animate an actor (ie. `St.Entry`) in X axis or
`adjustAnimationTime()` can change the animation time.

## `BackgroundAppMenuItem`

`BackgroundAppMenuItem` is using spinner animation that can start spinning
on quitting the app.

| Type        | Where                                                        |
| ----------- | ------------------------------------------------------------ |
| Created In  | `/ui/status/backgroundApps.js/BackgroundAppMenuItem._init()` |
| Style Class | `.spinner`                                                   |

## `Backlight`

[ui.status.backlight][backlight] is a new section in quick settings
that allows you to control the keyboard backlight.

| Type           | Where                                                   |
| -------------- | ------------------------------------------------------- |
| Direct Access  | `/ui/main.js/panel.statusArea.quickSettings._backlight` |
| Created In     | `/ui/panel.js/QuickSettings._init()`                    |
| Style Class    | `.keyboard-brightness-item`                             |

## `Camera`

[ui.status.camera][camera] is a new indicator to show the camera device is in use.

| Type           | Where                                                |
| -------------- | ---------------------------------------------------- |
| Direct Access  | `/ui/main.js/panel.statusArea.quickSettings._camera` |
| Created In     | `/ui/panel.js/QuickSettings._init()`                 |
| Style Class    | `.privacy-indicator`                                 |

## `DND`

`addClickAction()` is a new method for [draggable][draggable] that allows you to add
[click action][click-action] to your draggable actor.

## `Math.clamp()`

GNOME Shell 45 is offering [Math.clamp()][clamp] function and you can clamp numbers
between a min and a max. This is only available in `extension.js`, not `prefs.js`.

## `MprisPlayer.app`

There is a new `app` property in `MprisPlayer` that gives you
[Shell.App][shell-app] or `null`. It can be used to get the current player app.

## `searchController`

You can now get the `searchController` instance by
`/ui/main.js/overview.searchController`.

### `SearchController` Provider

`SearchController` now offers `addProvider()` and `removeProvider()` so you can
add and remove the search provider object easier.

## `Panel.toggleQuickSettings()`

GNOME Shell 45 added `toggleQuickSettings()` to the panel. You can toggle
quick settings menu via `ui.main.panel.toggleQuickSettings()`.

## `Panel.toggleAppMenu()`

GNOME Shell 45 removed `Panel.toggleAppMenu()` since the keyboard shortcut
for app menu has been removed.

## `Clutter.Event.button`

If you are using `Clutter.Event.button` in your code you should use
`Clutter.Event.get_button()` instead.

## Logging

`log()` is just an alias for `console.log()` now and you no longer can filter
`journald` by `GNOME_SHELL_EXTENSION_UUID` and `GNOME_SHELL_EXTENSION_NAME`.

`console.log()` isn't new in GNOME Shell 45 but if you are still using `log()`
for different log levels, you can use `console` instead:

- `console.debug()`
- `console.error()`
- `console.info()`
- `console.log()`
- `console.warn()`

## `WorkspaceIndicators`

`ActivitiesButton` no longer has a label. Instead, it uses `WorkspaceIndicators`
as its child.

| Type                | Where                                                       |
| ------------------- | ----------------------------------------------------------- |
| Implementation Path | `/ui/panel.js/WorkspaceIndicators`                          |
| Direct Access       | `/ui/main.js/panel.statusArea.activities.get_first_child()` |
| Created In          | `/ui/panel.js/ActivitiesButton._init()`                     |
| Style Class         | `#panelActivities StBoxLayout`                              |

The dots inside `WorkspaceIndicators` are instance of `WorkspaceDot`.
`WorkspaceDot` uses `.scaleIn()` and `.scaleOutAndDestroy()` to animate the dots
when the workspace is getting changed:

| Type                | Where                                                |
| ------------------- | ---------------------------------------------------- |
| Implementation Path | `/ui/panel.js/WorkspaceDot`                          |
| Style Class         | `.workspace-dot` (`#panelActivities .workspace-dot`) |

There is also `/ui/main.js/panel.INACTIVE_WORKSPACE_DOT_SCALE` for
inactive workspace dots.

[ego]: https://extensions.gnome.org/
[animation-utils]: https://gitlab.gnome.org/GNOME/gnome-shell/-/blob/main/js/misc/animationUtils.js
[backlight]: https://gitlab.gnome.org/GNOME/gnome-shell/-/blob/main/js/ui/status/backlight.js
[camera]: https://gitlab.gnome.org/GNOME/gnome-shell/-/blob/main/js/ui/status/camera.js
[draggable]: https://gitlab.gnome.org/GNOME/gnome-shell/-/blob/a703e192ed4cd5df06f908e733ea4a28481bf95c/js/ui/dnd.js#L890
[click-action]: https://gjs-docs.gnome.org/clutter12~12/clutter.clickaction
[clamp]: https://gitlab.gnome.org/GNOME/gnome-shell/-/blob/8a8539ee6766058b39d0a5c0961a08f76799f4da/js/ui/environment.js#L357
[shell-app]: https://gjs-docs.gnome.org/shell12~12/shell.app
