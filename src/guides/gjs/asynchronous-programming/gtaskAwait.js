const {GLib, Gio} = imports.gi;


// This convenience function returns the same operation wrapped in a Promise
function loadContents(file) {
    return new Promise((resolve, reject) => {
        file.load_contents_async(GLib.PRIORITY_DEFAULT, null, (file_, res) => {
            try {
                const [, contents] = file.load_contents_finish(result);

                // If the task succeeds, we can return the result with resolve()
                resolve(contents);
            } catch (e) {
                // If an error occurred, we can report it using reject()
                reject(e);
            }
        });
    });
}

// Here is the synchronous, blocking form of this operation
function exampleSyncFunction() {
    try {
        const file = Gio.File.new_for_path('test-file.txt');
        const [, contents] = file.load_contents(null);

        log(`Read ${contents.length} bytes from ${file1.get_basename()}`);
    } catch (e) {
        logError(e, `Reading ${file.get_basename()}`);
    }
}

// Here is our asynchronous, non-blocking wrapper in use
async function exampleAsyncFunction() {
    try {
        const file = Gio.File.new_for_path('test-file.txt');
        const contents = await loadContents(file);

        log(`Read ${contents.length} bytes from ${file1.get_basename()}`);
    } catch (e) {
        logError(e, `Reading ${file.get_basename()}`);
    }
}
