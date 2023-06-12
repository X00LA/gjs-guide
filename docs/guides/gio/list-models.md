---
title: List Models
---

# List Models

List models are simple, standard interface for lists of `GObject` instances.
The simplicity of the API makes it easy to implement and consume, which has
made it the preferred method for populating list, grid and tree widgets.

GTK4 includes additional `Gio.ListModel` implementations that can filter, sort,
flatten lists of lists, and more. This guide focuses on the implementation
and usage of `Gio.ListModel`, primarily as introductory material for list view
widgets and others in GTK4.

**See Also**

* [GTK4: List Widget Overview](https://docs.gtk.org/gtk4/section-list-widget.html)
* [GObject Interfaces](/guides/gobject/interfaces.html)
* [GObject GType](/guides/gobject/gtype.html)


## Basic Implementation

::: tip NOTE
`Gio.ListModel` only works with types that inherit from `GObject.Object`, and
will not accept boxed types such as [`GObject.TYPE_JSOBJECT`][gtype-jsobject].
:::

The `Gio.ListModel` interface only defines a read-only implementation. All that
is required is implementing three methods, and emitting one signal at the
appropriate time.

1. `Gio.ListModel.get_item(position)`

   This method must return the `GObject.Object` at `position`, or `null` if an
   invalid position is passed. This allows easily iterating the list, without
   checking the length.

2. `Gio.ListModel.get_item_type()`

   This method must return a [GType](/guides/gobject/gtype.html) shared by all
   objects in the list. It may simply be `GObject.Object`, or any other common
   ancestor or `GObject.Interface` of the objects.

3. `Gio.ListModel.get_n_items()`

   This method must return the number of items in the list. Additionally, when
   [`Gio.ListModel::items-changed`][glistmodel-itemschanged] is emitted, it must
   return the new value.

The simplest way to demonstrate the list model API, is to wrap one around an
`Array` and expose the elements.

@[code js](@src/guides/gobject/interfaces/arrayStore.js)

When implementing a list model in GJS, it's also quite simple to add support for
the [JavaScript Iterator][js-iterators] protocol:

@[code js](@src/guides/gio/list-models/arrayStoreIterable.js)

[glistmodel-itemschanged]: https://gjs-docs.gnome.org/gio20/gio.listmodel#signal-items-changed
[gtype-jsobject]: (/guides/gobject/gtype.html#javascript-types)
[js-iterators]: https://developer.mozilla.org/docs/Web/JavaScript/Guide/Iterators_and_Generators

## Basic Usage

### GListStore

`Gio.ListStore` is an implementation of `Gio.ListModel` suitable for common use
cases, with a fast-path for iterating the items sequentially. It's usually the
best choice for generic usage, and implements the JavaScript Iterator protocol
already.

@[code js](@src/guides/gio/list-models/listStore.js)

### Consuming List Models

Usually objects implementing `Gio.ListModel` are bound to widget with a
convenience function, or wrapped in another model like
[`Gtk.SelectionModel`][gtk-selectionmodel] and used to populate a widget like
[`Gtk.ListView`][gtk-listview].

However, it's helpful when first using widgets that consume list models, to
understand how these widgets will use the model internally.

@[code js](@src/guides/gio/list-models/basicUsage.js)

[gtk-listview]: https://gjs-docs.gnome.org/gtk40/gtk.listview
[gtk-selectionmodel]: https://gjs-docs.gnome.org/gtk40/gtk.selectionmodel

