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

### `Meta`

These `Meta` functions have been renamed and moved to the new namespace:

| Old                                     | New                                    |
| --------------------------------------- | -------------------------------------- |
| `Meta.disable_unredirect_for_display`   | `Meta.Compositor.disable_unredirect`   |
| `Meta.enable_unredirect_for_display`    | `Meta.Compositor.enable_unredirect`    |
| `Meta.get_top_window_group_for_display` | `Meta.Compositor.get_top_window_group` |
| `Meta.get_window_actors`                | `Meta.Compositor.get_window_actors`    |
| `Meta.get_window_group_for_display`     | `Meta.Compositor.get_window_group`     |

[`St.ImageContent`]: https://gjs-docs.gnome.org/st15~15/st.imagecontent
