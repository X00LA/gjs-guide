const { Gio } = imports.gi;


// These three functions are the callbacks to `Gio.bus_own_name()`:

// If there is a client waiting for the well-known name to appear on the bus,
// you probably want to export your interfaces here. This way the interfaces are
// ready to be used when the client is notified the name has been owned.
function onBusAcquired(connection, name) {
    console.log(`${name}: connection acquired`);
}

// On the other hand, if you were using something like GDBusObjectManager to
// watch for interfaces, you could export your interfaces here.
function onNameAcquired(connection, name) {
    console.log(`${name}: name acquired`);
}

// Typically you won't see this callback invoked, but it might happen if you try
// to own a name that was already owned by someone else.
function onNameLost(connection, name) {
    console.log(`${name}: name lost`);
}

// Just like a signal handler ID, the `Gio.bus_own_name()` function returns a
// unique ID we can use to unown the name when we're done with it.
const ownerId = Gio.bus_own_name(
    Gio.BusType.SESSION,
    'guide.gjs.Test',
    Gio.BusNameOwnerFlags.NONE,
    onBusAcquired,
    onNameAcquired,
    onNameLost);

// Note that `onNameLost()` is NOT invoked when manually unowning a name.
Gio.bus_unown_name(ownerId);
