---
title: Popup Menu
---

# Popup Menu

The [`PopupMenu`][js-popupmenu] module contains classes for creating and working
with menus in GNOME Shell, most commonly used with panel elements.

The two primary elements of the `PopupMenu` module are items and menus.

[js-popupmenu]: https://gitlab.gnome.org/GNOME/gnome-shell/-/tree/main/js/ui/popupMenu.js


## Menu Items

### Ornaments

Most menu items can have ornaments on them. These are small indicators placed
before the rest of the item, like a check mark or a radio button.

* `PopupMenu.Ornament.NONE` — No ornament
* `PopupMenu.Ornament.DOT` — A small dot (i.e. radio button)
* `PopupMenu.Ornament.CHECK` — A check mark
* `PopupMenu.Ornament.HIDDEN` — Hides the ornament, freeing up the space

### `PopupBaseMenuItem`

There are several types of menu items, all derived from the abstract base-class
`PopupBaseMenuItem`. This class cannot be created by itself, but contains a
number of methods, properties and signals common to all items.

#### Construct Parameters

* (`Object`) params — Additional item properties
    * (`Boolean`) reactive — Whether the item is sensitive; `true` by default
    * (`Boolean`) active — Whether the item is active; `true` by default
    * (`Boolean`) hover — Whether the item responds to the pointer being hovered
        over it; `true` by default
    * (`Boolean`) style_class — The CSS class of the item; `null` by default
    * (`Boolean`) can_focus — Whether the item can be focused; `true` by default

#### Properties

* (`Boolean`) `active` — A read-write property, `true` when the item is selected
    or hovered.
* (`Boolean`) `sensitive` — A read-write property, `true` when the item can be
    selected and activated.

#### Methods

* `setOrnament(ornament)`

    Used to set an [ornament](#ornaments) on a menu item.

### `PopupMenuItem`

This is the most basic of menu items type, with just a label.

#### Construct Parameters

* (`String`) text — The item label
* (`Object`) params — Additional item properties

#### Properties

* (`St.Label`) `label` — A [`St.Label`][stlabel]

[stlabel]: https://gjs-docs.gnome.org/st10/st.label

#### Example

```js
const PopupMenu = imports.ui.popupMenu;

const menuItem = new PopupMenu.PopupMenuItem('Item Label',
    {});
    
// Setting the label
menuItem.label.text = 'New Label';
```

### `PopupImageMenuItem`

This menu item is like `PopupMenuItem`, with a small icon placed before the
label.

#### Construct Parameters

* (`String`) text — The item label
* (`String`|`Gio.Icon`) icon — A themed icon name or [`Gio.Icon`][gicon]
* (`Object`) params — Additional item properties

#### Properties

* (`St.Icon`) `icon` — A [`St.Icon`][sticon] if `wantIcon` was `true` at
    construct time.
* (`St.Label`) `label` — A [`St.Label`][stlabel]

[sticon]: https://gjs-docs.gnome.org/st10/st.icon
[stlabel]: https://gjs-docs.gnome.org/st10/st.label

#### Example

```js
const PopupMenu = imports.ui.popupMenu;

const menuItem = new PopupMenu.PopupImageMenuItem('Item Label',
    'info-symbolic', {});

// Setting the icon
menuItem.icon.icon_name = 'info-symbolic';

// Setting the label
menuItem.label.text = 'New Label';
```

[gicon]: https://gjs-docs.gnome.org/gio20/gio.icon

### `PopupSeparatorMenuItem`

This menu item is used to separate other items, with an optional label.

#### Construct Parameters

* (`String`) text — Optional item label

#### Properties

* (`St.Label`) `label` — A [`St.Label`][stlabel]

[stlabel]: https://gjs-docs.gnome.org/st10/st.label

#### Example

```js
const PopupMenu = imports.ui.popupMenu;

const menuItem = new PopupMenu.PopupSeparatorMenuItem('Optional Label');

// Setting the label
menuItem.label.text = 'New Label';
```

### `PopupSwitchMenuItem`

This menu item is like `PopupMenuItem`, with a switch placed after the label.

#### Construct Parameters

* (`String`) text — The item label
* (`Boolean`) active — The initial state of the switch
* (`Object`) params — Additional item properties

#### Properties

* (`St.Label`) `label` — A [`St.Label`][stlabel]

[stlabel]: https://gjs-docs.gnome.org/st10/st.label

#### Example

```js
const PopupMenu = imports.ui.popupMenu;

const menuItem = new PopupMenu.PopupSwitchMenuItem('Item Label',
    true, {});

// Setting the label
menuItem.label.text = 'New Label';
```

### `PopupSubMenuMenuItem`

This menu item represent a submenu containing other items. It has an label, icon
and expander to reveal the items it contains.

#### Construct Parameters

* (`String`) text — The item label
* (`Boolean`) wantIcon — Whether space should be allocated for an icon

#### Properties

* (`St.Icon`) `icon` — A [`St.Icon`][sticon] if `wantIcon` was `true` at
    construct time.
* (`St.Label`) `label` — A [`St.Label`][stlabel]
* (`PopupMenu.PopupSubMenu`) `menu` — The submenu

[sticon]: https://gjs-docs.gnome.org/st10/st.icon
[stlabel]: https://gjs-docs.gnome.org/st10/st.label

#### Methods

* `setSubmenuShown(open)`

    Open or close the submenu.

#### Example

```js
const PopupMenu = imports.ui.popupMenu;

const menuItem = new PopupMenu.PopupSubMenuMenuItem('Item Label',
    true, {});

// Setting the icon
menuItem.icon.icon_name = 'info-symbolic';

// Setting the label
menuItem.label.text = 'New Label';

// Adding items
menuItem.menu.addAction('Submenu Item 1', () => console.log('activated'));
menuItem.menu.addAction('Submenu Item 2', () => console.log('activated'));
```


## Menus

### `PopupMenu`

This is the most straight forward menu.

#### Construct Parameters

* (`Clutter.Actor`) sourceActor — The [`Clutter.Actor`][clutteractor] the menu
    points to.
* (`Number`) arrowAlignment — A number between 0..1 for the alignment of the box
    pointer arrow
* (`St.Side`) arrowSide — The [`St.Side`][stside] the box pointer arrow is on

[clutteractor]: https://gjs-docs.gnome.org/clutter10/clutter.actor
[stside]: https://gjs-docs.gnome.org/st10/st.side

#### Example

```js
const St = imports.gi.St;
const PopupMenu = imports.ui.popupMenu;

const sourceActor = new St.Widget();
const menu = new PopupMenu.PopupMenu(sourceActor, 0.0, St.Side.TOP);

// Adding items
menu.addAction('Menu Item', () => console.log('activated'));
```

### `PopupMenuSection`

This is a menu that can be added to other menus as though it were an item. It's
usually used to organize items into groups, then added to a parent menu.

#### Example

```js
const St = imports.gi.St;
const PopupMenu = imports.ui.popupMenu;

// Parent Menu
const sourceActor = new St.Widget();
const menu = new PopupMenu.PopupMenu(sourceActor, 0.0, St.Side.TOP);

// Menu Section
const section = new PopupMenu.PopupMenu();
section.addAction('Menu Item', () => console.log('activated'));

menu.addMenuItem(section);
```

### `PopupSubMenu`

This menu should typically only be used indirectly, by creating a
[`PopupSubMenuMenuItem`](#popupsubmenumenuitem).

#### Construct Parameters

* (`Clutter.Actor`) sourceActor — The [`Clutter.Actor`][clutteractor] the menu
    points to.
* (`Clutter.Actor`) sourceArrow — The parent item's expander arrow

[clutteractor]: https://gjs-docs.gnome.org/clutter10/clutter.actor

