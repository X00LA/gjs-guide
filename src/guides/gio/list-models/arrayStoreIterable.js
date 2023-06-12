const {Gio, GObject} = imports.gi;


var ArrayStore = GObject.registerClass({
    Implements: [Gio.ListModel],
}, class ArrayStore extends GObject.Object {
    constructor() {
        super();

        this.#items = [];
    }

    vfunc_get_item(position) {
        return this.#items[position] || null;
    }

    vfunc_get_item_type() {
        return GObject.Object.$gtype;
    }

    vfunc_get_n_items() {
        return this.#items.length;
    }

    /*
     * Simply wrap the internal iterable to support `for..of` operations
     */
    *[Symbol.iterator]() {
        for (const item of this.#items)
            yield item;
    }
});



const listModel = new ArrayStore();

for (const item of listModel)
    console.log(`Item of type ${item.constructor.$gtype.name}`);
