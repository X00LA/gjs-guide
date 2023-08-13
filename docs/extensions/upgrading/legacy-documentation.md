---
title: Legacy Documentation
---

# Legacy Documentation

This document is an archive of extension documentation for versions before major
changes to GNOME Shell. For example, how preferences worked before GTK4 and
Adwaita, or how extensions worked before GNOME Shell began using ESModules.

If you are trying to migrate an extension to a newer version of GNOME Shell,
please see the available [Porting Guides](../README.md#porting-guides) instead.

## Imports and Modules

::: tip
The following documentation about modules only applies to GNOME 44 and earlier.
:::

#### Exporting Modules

Larger extensions or extensions with discrete components often separate code
into modules, including GNOME Shell. You can put code to be exported into `.js`
files and import them in `extension.js`, `prefs.js` or each other.

The basic rules of exporting with GJS's import system are that anything defined
with `var` will be exported, while anything defined with `const` or `let` will
NOT be exported.

@[code js](@src/extensions/upgrading/legacy-documentation/importsModulesExporting.js)

#### Importing Modules

If placed in `example@gjs.guide/exampleLib.js` the script above would be
available as `Me.imports.exampleLib`. If it was in a subdirectory, such as
`example@gjs.guide/modules/exampleLib.js`, you would access it as
`Me.imports.modules.exampleLib`.

@[code js](@src/extensions/upgrading/legacy-documentation/importsModules.js)

Many of the elements in GNOME Shell like panel buttons, popup menus and
notifications are built from reusable classes and functions, found in modules
like these:

* [`js/misc/extensionUtils.js`][extension-utils]
* [`js/ui/modalDialog.js`][modal-dialog]
* [`js/ui/panelMenu.js`][panel-menu]
* [`js/ui/popupMenu.js`][popup-menu]

You can browse around in the `js/ui/` folder or any other JavaScript file under
`js/` for more code to be reused. Notice the path structure in the links above
and how they compare to the imports below:

```js
const ExtensionUtils = imports.misc.extensionUtils;
const ModalDialog = imports.ui.modalDialog;
const PanelMenu = imports.ui.panelMenu;
const PopupMenu = imports.ui.popupMenu;
```

[extension-utils]: https://gitlab.gnome.org/GNOME/gnome-shell/blob/main/js/misc/extensionUtils.js
[modal-dialog]: https://gitlab.gnome.org/GNOME/gnome-shell/blob/main/js/ui/modalDialog.js
[panel-menu]: https://gitlab.gnome.org/GNOME/gnome-shell/blob/main/js/ui/panelMenu.js
[popup-menu]: https://gitlab.gnome.org/GNOME/gnome-shell/blob/main/js/ui/popupMenu.js

#### Importing Libraries

Extensions can import libraries from the GNOME platform, or any other library
supporting [GObject Introspection][gobject-introspection]. There are also a few
built-in libraries such as [`Cairo`][cairo] and [`Gettext`][gettext] that are
imported differently.

@[code js](@src/extensions/upgrading/legacy-documentation/importsLibraries.js)

[gobject-introspection]: https://gi.readthedocs.io/en/latest/index.html
[cairo]: https://gjs-docs.gnome.org/gjs/cairo.md
[gettext]: https://gjs-docs.gnome.org/gjs/gettext.md

## Extension

### GNOME Shell 44

Below are the types, patterns and examples for extensions written for GNOME 44
and earlier.

#### ExtensionMeta

Below is the signature of the meta object (i.e. `ExtensionMeta`) passed to the
`init()` function of extensions:

@[code js](@src/extensions/upgrading/legacy-documentation/extensionMetaLegacy.js)

#### Class Pattern

Below is the scaffolding for an extension class:

@[code js](@src/extensions/upgrading/legacy-documentation/extensionClassLegacy.js)

#### Module Pattern

Below is the scaffolding for an extension using top-level functions:

@[code js](@src/extensions/upgrading/legacy-documentation/extensionFunctionsLegacy.js)

#### Complete Example

Below is a working example of an extension for GNOME Shell 44 or earlier:

@[code js](@src/extensions/upgrading/legacy-documentation/extensionExampleLegacy.js)

## Preferences

### GNOME 42

::: tip
This documentation covers preferences for GNOME 42 to GNOME 44, since there
were no breaking changes between those releases.
:::

Below is the scaffolding for extension preferences using Adwaita and GTK4:

@[code js](@src/extensions/upgrading/legacy-documentation/prefs42.js)

### GNOME 40

Below is the scaffolding for extension preferences using GTK4:

@[code js](@src/extensions/upgrading/legacy-documentation/prefs40.js)

### GNOME 3.x

Below is the scaffolding for extension preferences using GTK3:

@[code js](@src/extensions/upgrading/legacy-documentation/prefs3.js)

## Translations

::: tip
See [`ExtensionUtils`](../topics/extension-utils.md) for more complete
documentation of translation functions available before GNOME 45.
:::

### GNOME 41

::: tip
This documentation covers translations for GNOME 41 to GNOME 44, since there
were no breaking changes between those releases.
:::

@[code js{10-15,33-46,61-63}](@src/extensions/upgrading/legacy-documentation/translations41.js)

### GNOME 40

::: tip
This documentation covers translations for GNOME 40 and earlier, but may not be
accurate for all previous versions of GNOME Shell.
:::

@[code js{10-19,37-50,65-67}](@src/extensions/upgrading/legacy-documentation/translations40.js)
