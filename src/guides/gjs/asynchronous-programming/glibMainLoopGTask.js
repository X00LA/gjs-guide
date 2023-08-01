const {GLib, Gio} = imports.gi;


const loop = new GLib.MainLoop(null, false);
const file = Gio.File.new_for_path('test-file.txt');

// GTask-based operations invoke a callback when the task completes
file.delete_async(GLib.PRIORITY_DEFAULT, null, (file, result) => {
    log('This callback was invoked because the task completed');

    try {
        file.delete_finish(result);
    } catch (e) {
        logError(e);
    }
});

loop.run();
