---
title: St Widgets
---

# St Widgets

The [`PopupMenu`][js-popupmenu] module have menu items like PopupMenuItem,PopupSeparatorMenuItem,PopupImageMenuItem,PopupMenuSection,PopupSubMenuMenuItem. All of these use ['St widgets'][stwidget]. It is possible to add st widgets to  PopUpMenu as per the extension requirement.

[js-popupmenu]: https://gitlab.gnome.org/GNOME/gnome-shell/-/tree/main/js/ui/popupMenu.js

[stwidget]: https://gjs-docs.gnome.org/st12~12/

## Imports

In order to use st widgets import ['St widgets'][stwidget] library.

[stwidget]: https://gjs-docs.gnome.org/st12~12/

@[code{3} js](@src/extensions/topics/quick-settings/extension.js)

## Example Usage

### Scrollview 

The following example shows how ['St scroll-view'][stscrollview] widget can be added to  PopupMenu. 

[stscrollview]: https://gjs-docs.gnome.org/st12~12/st.scrollview  

#### Example 

@[code js] (@src/extensions/topics/st-widgets/extension.js)
