const {GLib, Gio} = imports.gi;


// A simple asynchronous read loop
async function readOutput(stream, lineBuffer) {
    try {
        const [line] = stream.read_line_async(0, null);

        if (line !== null) {
            lineBuffer.push(line);
            readOutput(stream, lineBuffer);
        }
    } catch (e) {
        logError(e);
    }
}

try {
    const [, pid, stdin, stdout, stderr] = GLib.spawn_async_with_pipes(
        // Working directory, passing %null to use the parent's
        null,
        // An array of arguments
        ['ls', '/'],
        // Process ENV, passing %null to use the parent's
        null,
        // Flags; we need to use PATH so `ls` can be found and also need to know
        // when the process has finished to check the output and status.
        GLib.SpawnFlags.SEARCH_PATH | GLib.SpawnFlags.DO_NOT_REAP_CHILD,
        // Child setup function
        null
    );

    // Any unused streams still have to be closed explicitly, otherwise the
    // file descriptors may be left open
    GLib.close(stdin);

    // Okay, now let's get output stream for `stdout`
    const stdoutStream = new Gio.DataInputStream({
        base_stream: new Gio.UnixInputStream({
            fd: stdout,
            close_fd: true,
        }),
        close_base_stream: true,
    });

    // We'll read the output asynchronously to avoid blocking the main thread
    const stdoutLines = [];
    readOutput(stdoutStream, stdoutLines);

    // We want the real error from `stderr`, so we'll have to do the same here
    const stderrStream = new Gio.DataInputStream({
        base_stream: new Gio.UnixInputStream({
            fd: stderr,
            close_fd: true,
        }),
        close_base_stream: true,
    });

    const stderrLines = [];
    readOutput(stderrStream, stderrLines);

    // Watch for the process to finish, being sure to set a lower priority than
    // we set for the read loop, so we get all the output
    GLib.child_watch_add(GLib.PRIORITY_DEFAULT_IDLE, pid, (pid, status) => {
        if (status === 0) {
            log(stdoutLines.join('\n'));
        } else {
            logError(new Error(stderrLines.join('\n')));
        }

        // Ensure we close the remaining streams and process
        stdoutStream.close(null);
        stderrStream.close(null);
        GLib.spawn_close_pid(pid);
    });
} catch (e) {
    logError(e);
}
