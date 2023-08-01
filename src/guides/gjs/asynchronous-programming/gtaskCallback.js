const {GLib, Gio} = imports.gi;


const loop = new GLib.MainLoop(null, false);
const file = Gio.File.new_for_path('test-file.txt');

// This callback will be invoked once the operation has been completed
function loadContentsCb(file, result) {
    try {
        const [, contents] = file.load_contents_finish(result);

        log(`Read ${content.length} bytes from ${file.get_basename()}`);
    } catch (e) {
        logError(e, `Reading ${file.get_basename()}`);
    }
}

// This function takes the GFile object as input, reads the contents in another
// thread, then invokes loadContentsCb() in the main thread.
file.load_contents_async(GLib.PRIORITY_DEFAULT, null, loadContentsCb);

loop.run();
