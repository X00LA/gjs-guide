const { GLib, Gio } = imports.gi;


/*
 * The value type of a stateful action is set at construction from the initial
 * value, and can't be changed afterwards.
 */
const stateAction = new Gio.SimpleAction({
    name: 'stateAction',
    state: GLib.Variant.new_boolean(true),
});

stateAction.connect('notify::state', (action, pspec) => {
    console.log(`${action.name} changed: ${action.state.print(true)}`);
});
