---
title: Port Extensions to GNOME Shell 48
---
# Port Extensions to GNOME Shell 48

## Metadata

::: tip
There were no relevant changes to `metadata.json` in GNOME 48.
:::

## Extension

::: tip
There were no relevant changes to `extension.js` in GNOME 48.
:::

## Preferences

::: tip
There were no relevant changes to `prefs.js` in GNOME 48.
:::

## GJS

### `Clutter.Image`

`Clutter.Image` has been removed and you can use [`St.ImageContent`] instead.
There is no need to version check for `St.ImageContent`
as it's already available in GNOME Shell 45 and higher.

[`St.ImageContent`]: https://gjs-docs.gnome.org/st15~15/st.imagecontent

