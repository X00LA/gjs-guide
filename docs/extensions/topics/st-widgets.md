---
title: St Widgets
---

# St Widgets

The [`PopupMenu`][js-popupmenu] module have menu items like PopupMenuItem,PopupSeparatorMenuItem,PopupImageMenuItem,PopupMenuSection,PopupSubMenuMenuItem. All of these use st widgets. It is possible to add st widgets to  PopUpMenu as per the extension requirement.

[js-popupmenu]: https://gitlab.gnome.org/GNOME/gnome-shell/-/tree/main/js/ui/popupMenu.js

## Imports

Import st widget library to add widgets as needed.

@[code{3} js](@src/extensions/topics/quick-settings/extension.js)

## Example Usage

### Scrollview 

The following example shows how st Scrollview widget can be added to  PopupMenu. 

@[code js] (@src/extensions/topics/st-widgets/extension.js)
