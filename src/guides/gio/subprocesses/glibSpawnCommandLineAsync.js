const {GLib} = imports.gi;


try {
    GLib.spawn_command_line_async('ls /');

    // The process must have started because it didn't throw an error, but did
    // it actually succeed? By the way, where's my output?
} catch (e) {
    logError(e);
}
