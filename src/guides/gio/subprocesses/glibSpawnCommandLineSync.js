const ByteArray = imports.byteArray;
const {GLib} = imports.gi;


try {
    let [, stdout, stderr, status] = GLib.spawn_command_line_sync('ls /');

    if (status !== 0) {
        if (stderr instanceof Uint8Array)
            stderr = ByteArray.toString(stderr);

        throw new Error(stderr);
    }

    if (stdout instanceof Uint8Array)
        stdout = ByteArray.toString(stdout);

    // Now were done blocking the main loop, phewf!
    log(stdout);
} catch (e) {
    logError(e);
}
