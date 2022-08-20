---
title: Port Extensions to GNOME Shell 43
---
# Port Extensions to GNOME Shell 43

## Quick Settings

GNOME Shell 43 removed `aggregateMenu` and uses quick settings instead:

| Type                      | Where                                 |
| ------------------------- | ------------------------------------- |
| Direct access             | `Main.panel.statusArea.quickSettings` |
| Columns count             | `ui.panel.N_QUICK_SETTINGS_COLUMNS`   |
| Panel menu button         | `ui.panel.QuickSettings`              |

`ui.quickSettings` is a new module for quick settings menu, items, slider,
toggle and toggle menu.

## Screen Sharing Indicator

GNOME Shell 43 also have a new screen sharing indicator in panel:

| Type                      | Where                                 |
| ------------------------- | ------------------------------------- |
| Direct access             | `Main.panel.statusArea.screenSharing` |

## App display

App display have new `AppGrid` and `BaseAppViewGridLayout` class.

The grid layout allows you to manage the layout such as going to another page
and toggling the page indicators visiblity.

## Singals

GNOME Shell 43 has new `signals` module in misc with `EventEmitter`
to handle signals for pure JavaScript classes.

