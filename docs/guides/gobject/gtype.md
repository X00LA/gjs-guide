---
title: GType
---

# GType

GType is the foundation of the GObject system. Internally a GType is an integer, but you can't access that integer in GJS.

## Contents

* [GType Object](#gtype-object)
* [GTypeName](#gtypename)
* [Type Constants](#type-constants)

## GType Object

Every GObject class has a static `$gtype` property that gives a GType object for the given type. This is the proper way to find the GType given an object or a class. For a class, `GObject.type_from_name('GtkLabel')` would work too if you know the GType name, but only if you had previously constructed a `Gtk.Label` object.

```js
const GObject = imports.gi.GObject;

let objectInstance = new GObject.Object();

// Both of these calls return the same GType object
// expected output: [object GType for 'GObject']
log(GObject.Object.$gtype);
log(objectInstance.constructor.$gtype);
```

## GTypeName

The `name` property of a GType object gives the GType name as a string ('GObject' in the example above). This is the proper way to find the type name given an object or a class.

By default, the GType name of a subclass in GJS will be the class name prefixed with `Gjs_`. If you want to specify your own name, you can pass it as the value for the `GTypeName` property to `GObject.registerClass()`.

```js
const GObject = imports.gi.GObject;

const SubclassOne = GObject.registerClass({
}, class SubclassOne extends GObject.Object {
});

const SubclassTwo = GObject.registerClass({
    GTypeName: 'CustomName',
}, class SubclassTwo extends GObject.Object {
});

let obj = new GObject.Object();
let one = new SubclassOne();
let two = new SubclassTwo();

// expected output: 'GObject'
log(GObject.Object.$gtype.name);
log(obj.constructor.$gtype.name);

// expected output: 'Gjs_SubclassOne'
log(SubclassOne.$gtype.name);
log(one.constructor.$gtype.name);

// expected output: 'CustomName'
log(SubclassTwo.$gtype.name);
log(two.constructor.$gtype.name);
```

[`instanceof`][mdn-instanceof] can be used to compare an object instance to a **constructor object**.

```js
log(typeof labelInstance);
// expected output: object

log(labelInstance instanceof Gtk.Label);
// expected output: true
```

[mdn-instanceof]: https://developer.mozilla.org/docs/Web/JavaScript/Reference/Operators/instanceof

## Type Constants

For convenience, GJS has predefined constants for a number of built-in types. These are equivalent to the `$gtype` property of a given object:

```js
if (GObject.Object.$gtype === GObject.TYPE_OBJECT)
    log('equivalent');

// All number types are based on JavaScript's Number
if (GObject.TYPE_INT === Number.$gtype &&
    GObject.TYPE_DOUBLE === Number.$gtype)
    log('equivalent');
```

| Constant                 | GLib             | JavaScript          |
|--------------------------|------------------|---------------------|
| `GObject.TYPE_BOOLEAN`   | `gboolean`       | `Boolean`           |
| `GObject.TYPE_STRING`    | `gchararray`     | `String`            |
| `GObject.TYPE_INT`       | `gint`           | `Number`            |
| `GObject.TYPE_UINT`      | `guint`          | `Number`            |
| `GObject.TYPE_LONG`      | `glong`          | `Number`            |
| `GObject.TYPE_ULONG`     | `gulong`         | `Number`            |
| `GObject.TYPE_INT64`     | `gint64`         | `Number`            |
| `GObject.TYPE_UINT64`    | `guint64`        | `Number`            |
| `GObject.TYPE_FLOAT`     | `gfloat`         | `Number`            |
| `GObject.TYPE_DOUBLE`    | `gdouble`        | `Number`            |
| `GObject.TYPE_ENUM`      | `GEnum`          | `Number`            |
| `GObject.TYPE_FLAGS`     | `GFlags`         | `Number`            |
| `GObject.TYPE_OBJECT`    | `GObject`        | `GObject.Object`    |
| `GObject.TYPE_INTERFACE` | `GInterface`     | `GObject.Interface` |
| `GObject.TYPE_BOXED`     | `GBoxed`         |                     |
| `GObject.TYPE_POINTER`   | `gpointer`       | `void`              |
| `GObject.TYPE_PARAM`     | `GParam`         | `GObject.ParamSpec` |
| `GObject.TYPE_VARIANT`   | `GVariant`       | `GLib.Variant`      |
| `GObject.TYPE_GTYPE`     | `GType`          | `GObject.Type`      |

