const {GLib, Gio} = imports.gi;


// This is the process that we'll be running
const script = `
echo "BEGIN";

while read line; do
  echo "$line";
  sleep 1;
done;
`;


// This function simply writes the current time to `stdin`
function writeInput(stdin) {
    let date = new Date().toLocaleString();

    stdin.write_bytes_async(
        new GLib.Bytes(`${date}\n`),
        GLib.PRIORITY_DEFAULT,
        null,
        (stdin, res) => {
            try {
                stdin.write_bytes_finish(res);
                console.log(`WROTE: ${date}`)
            } catch (e) {
                logError(e);
            }
        }
    );
}

// This function reads a line from `stdout`, then queues another read/write
function readOutput(stdout, stdin) {
    stdout.read_line_async(GLib.PRIORITY_LOW, null, (stdout, res) => {
        try {
            let line = stdout.read_line_finish_utf8(res)[0];

            if (line !== null) {
                console.log(`READ: ${line}`);
                writeInput(stdin);
                readOutput(stdout, stdin);
            }
        } catch (e) {
            logError(e);
        }
    });
}

try {
    const proc = Gio.Subprocess.new(['bash', '-c', script],
        Gio.SubprocessFlags.STDIN_PIPE | Gio.SubprocessFlags.STDOUT_PIPE);

    // Watch for the process to exit, like normal
    proc.wait_async(null, (proc, res) => {
        try {
            proc.wait_finish(res);
        } catch (e) {
            logError(e);
        } finally {
            loop.quit();
        }
    });

    // Get the `stdin`and `stdout` pipes, wrapping `stdout` to make it easier to
    // read lines of text
    let stdinStream = proc.get_stdin_pipe();
    let stdoutStream = new Gio.DataInputStream({
        base_stream: proc.get_stdout_pipe(),
        close_base_stream: true
    });

    // Start the loop
    readOutput(stdoutStream, stdinStream);
} catch (e) {
    logError(e);
}

loop.run();
