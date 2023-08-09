---
title: Port Extensions to GNOME Shell 45
---

# Port Extensions to GNOME Shell 45

## ESM

GNOME Shell 45 moved to EMS (ECMAScript modules). That means you **MUST** use
the standard `import` instead of using old `imports`.

For example:

```js
// const GLib = imports.gi.GLib;
import GLib from 'gi://GLib';
```

```js
// imports.gi.versions.Soup = '3.0';
// const Soup = imports.gi.Soup;
import Soup from 'gi://Soup?version=3.0';
```

```js
// const Main = imports.ui.main;
import * as Main from 'resource:///org/gnome/shell/ui/main.js';
```

```js
// const {panel, wm} = imports.ui.main;
import {panel, wm} from 'resource:///org/gnome/shell/ui/main.js';
```

```js
// const Util = imports.misc.util;
import * as Util from 'resource:///org/gnome/shell/misc/util.js';
```

```js
// const Me = imports.misc.extensionUtils.getCurrentExtension();
// const MyModule = Me.imports.MyModule;
import * as MyModule from './MyModule.js';
```

# extension.js

`extension.js` should export a default class with `enable` and `disable` methods:

```js
export default class MyTestExtension {
    enable() {
    }

    disable() {
    }
}
```

