const {GLib, Gio} = imports.gi;


const loop = new GLib.MainLoop(null, false);
const file = Gio.File.new_for_path('test-file.txt');

// The callback will be invoked once the operation has been completed, even if
// it was cancelled.
function loadContentsCb(file, result) {
    try {
        const [, contents] = file.load_contents_finish(result);

        log(`Read ${content.length} bytes from ${file.get_basename()}`);
    } catch (e) {
        // If the operation was cancelled we probably did it on purpose, in
        // which case we may just want to mute the error
        if (!e.matches(Gio.IOErrorEnum, Gio.IOErrorEnum.CANCELLED))
            logError(e, `Reading ${file.get_basename()}`);
    }
}

// This is cancellable we will pass to the asynchronous method. We need to hold
// a reference to this somewhere if we want to cancel it.
const cancellable = new Gio.Cancellable();

// Start the operation
file.load_contents_async(GLib.PRIORITY_DEFAULT, cancellable, loadContentsCb);

// Cancel the operation by triggering the cancellable
cancellable.cancel();

loop.run();
