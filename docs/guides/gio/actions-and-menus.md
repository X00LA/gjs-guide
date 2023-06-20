---
title: Actions and Menus
---

# Actions and Menus

`Gio.Action` is a high-level interface used throughout the GNOME platform,
especially in GTK. Actions can provide a similar, but simpler interface to
functionality such as methods or properties. They can be used by widgets,
desktop notifications, menus or even remotely via D-Bus.

`Gio.MenuModel` is a related API, used to describe a menu structure with
sections, submenus and items. In the case of GTK, menu models can provide the
structure and presentation for `Gio.Action`. While actions are purely
functional, menu items can have labels, icons and map stateful actions to
elements like checkboxes and radio buttons

[dbus]: https://dbus.freedesktop.org/
[gvariant]: https://gjs-docs.gnome.org/glib20/glib.variant
[dspy]: https://flathub.org/apps/details/org.gnome.dspy
[gnome-builder]: https://flathub.org/apps/details/org.gnome.Builder

**Related Guides**

* [D-Bus Guide](/guides/gio/dbus.html)
* [GVariant Guide](/guides/glib/gvariant.html)

**GNOME Developer Documentation**

* [Actions](https://developer.gnome.org/documentation/tutorials/actions.html)
* [Menus](https://developer.gnome.org/documentation/tutorials/menus.html)


## GAction

[`Gio.Action`][gaction] is actually a GObject Interface that can be implemented
by objects, but you will almost always use [`Gio.SimpleAction`][gsimpleaction].
There are basically two kinds of actions, both supported by `Gio.SimpleAction`:

* A functional type that emits a signal when activated

   @[code js](@src/guides/gio/actions-and-menus/gactionActivatable.js)

* A stateful type that holds a value

   @[code js](@src/guides/gio/actions-and-menus/gactionStateful.js)

Actions are usually managed by objects that implement the
[`Gio.ActionGroup`][gactiongroup], and possibly [`Gio.ActionMap`][gactionmap]
interfaces. [`Gio.Application`][gapplication] implements both interfaces, as
does [`Gio.SimpleActionGroup`][gsimpleactiongroup] which can be used by itself.

@[code js](@src/guides/gio/actions-and-menus/gactionGroup.js)

[gaction]: https://gjs-docs.gnome.org/gio20/gio.action
[gactiongroup]: https://gjs-docs.gnome.org/gio20/gio.actiongroup
[gactionmap]: https://gjs-docs.gnome.org/gio20/gio.actionmap
[gapplication]: https://gjs-docs.gnome.org/gio20/gio.application
[gsimpleaction]: https://gjs-docs.gnome.org/gio20/gio.simpleaction
[gsimpleactiongroup]: https://gjs-docs.gnome.org/gio20/gio.simpleactiongroup

### Specialized Actions

Simple activatable and stateful actions are the most common actions used in
applications, but other types exist for specific use cases.

[`Gio.PropertyAction`][gpropertyaction] is a stateful action, which is created
from and bound to a [GObject Property][gobject-property]. Only read-write
properties with basic types are supported, including:

* `GObject.TYPE_BOOLEAN`
* `GObject.TYPE_INT32`
* `GObject.TYPE_UINT32`
* `GObject.TYPE_DOUBLE`
* `GObject.TYPE_FLOAT`
* `GObject.TYPE_STRING`
* Enumerations, which are stored as a string

The property value is not stored in the `Gio.Action`, but instead forwards
property change notifications as state changes:

@[code js](@src/guides/gio/actions-and-menus/gactionProperty.js)

GSettings also has a convenient method for creating actions bound to a settings
value. Boolean settings (i.e. `b`) will become an activatable action, which is
toggled when activated, while all other types are stateful with the same type
as the given key.

@[code js](@src/guides/gio/actions-and-menus/gactionSettings.js)

[gobject-property]: ../gobject/basics.md#property
[gpropertyaction]: https://gjs-docs.gnome.org/gio20/gio.propertyaction
[gtkactionable]: https://gjs-docs.gnome.org/gtk40/gtk.actionable


## GMenu

[`Gio.MenuModel`][gmenumodel] is an abstract-base class for defining ordered,
nested groups of menu items, sections and submenus. The defacto implementation
is [`Gio.Menu`][gmenu].

Unlike `Gio.Action`, menu models contain presentation information like labels
and icon names. It's also possible to define menu models in
[`Gtk.Builder` UI][gtkbuilder-ui] files, but only the API will be covered here.

### Menu Items

::: tip NOTE
`Gio.MenuItem` objects are immutable, meaning that once added to a menu any
changes to the items will not change the item in the model.
:::

Menu items can take several forms, aside from the standard item type which
corresponds to a standard activatable GAction. In particular, activatable
boolean types (i.e. `b`) become checkbox menu items, and stateful string types
and enumerations (i.e. `s`) become radio buttons.

@[code js](@src/guides/gio/actions-and-menus/gmenuItem.js)

[gmenu]: https://gjs-docs.gnome.org/gio20/gio.menu
[gmenumodel]: https://gjs-docs.gnome.org/gio20/gio.menumodel
