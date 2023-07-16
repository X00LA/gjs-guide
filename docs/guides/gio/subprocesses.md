---
title: Subprocesses
---

# Subprocesses

There are several ways to execute subprocesses with the GNOME platform, but
many of them are either cumbersome, error prone or limited. This article is
about launching subprocesses in GJS with `GSubprocess`.

## GLib

GLib actually includes a number of utilities for working with subprocesses, but
many applications written in C don't even use them. As a rule, you should always
look in the higher-level Gio before you look in GLib for a utility.

Skip ahead to [GSubprocess](#gsubprocess) if you aren't interested in why GLib's
spawn functions are less preferrable.

### Synchronous Execution

This first example is very common to see in GNOME Shell extensions, which
happens to be the worst place to use it.

Remember that the main thread of GNOME Shell is where user input and events are
happening. This process will run synchronously, doing I/O on the main thread,
blocking all other code from executing until it's finished:

```js
'use strict';

const ByteArray = imports.byteArray;
const GLib = imports.gi.GLib;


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

let loop = GLib.MainLoop.new(null, false);
loop.run();
```

### Asynchronous Execution

It is also possible to spawn simple processes asynchronously with GLib. Notice
however, the function demonstrated below won't give you an indication of whether
the process completed successfully (only if it started), when it completed or
any output from it.

@[code js](@src/guides/gio/subprocesses/glibSpawnCommandLineAsync.js)

### Asynchronous Communication

It's also possible to communicate with a process spawned by GLib and check it's
exit status. To do so, we'll need to open all three pipes (`stdin`, `stdout` and
`stderr`), close the ones we don't need, collect the output and add a child
watch to be notified when it completes.

Below is how you might do that with `GLib.spawn_async_with_pipes()`:

@[code js](@src/guides/gio/subprocesses/glibSpawnAsyncWithPipes.js)

Depending on your use case you could simplify the above somewhat, but this is
quite a bit more work that using `Gio.Subprocess`. You can see the example below
of [communicating with a subprocess](#communicating-with-processes) for a
comparison.


## GSubprocess

In contrast to the spawn functions available in GLib, `Gio.Subprocess` is both
simpler to use and safer for language bindings. It is just as powerful, does all
the cleanup you'd have to do yourself and is far more convenient for most use
cases.

### Basic Usage

The simplest usage of `Gio.Subprocess` amounts to creating a new initialized
object. Once this function returns without error, the process will have started.

@[code js](@src/guides/gio/subprocesses/gioSubprocessBasic.js)

[initable]: https://gjs-docs.gnome.org/gio20/gio.initable

### Waiting for Processes

If you simply need to wait until a process completes before performing another
operation, the best choice is `Gio.Subprocess.wait_async()`. This will allow you
to maintain a sequence of operations without blocking the main loop:

@[code js](@src/guides/gio/subprocesses/gioSubprocessWait.js)

`Gio.Subprocess.wait_check_async()` is a convenience function for calling
`Gio.Subprocess.wait_async()` and then `Gio.Subprocess.get_successful()` in the
callback:

@[code js](@src/guides/gio/subprocesses/gioSubprocessWaitCheck.js)

[wait_check]: https://gjs-docs.gnome.org/gio20/gio.subprocess#method-wait_check

### Communicating with Processes

For single run processes with text output, the most convenient function is
[`Gio.Subprocess.communicate_utf8()`][communicate_utf8]. If the output of the
process is not text or you just want the output in `GLib.Bytes`, you can use
[`Gio.Subprocess.communicate()`][communicate] instead.

These two functions take (optional) input to pass to `stdin` and collect all the
output from `stdout` and `stderr`. Once the process completes the output is
returned.

@[code js](@src/guides/gio/subprocesses/gioSubprocessCommunicateUTF8.js)

For processes that continue to run in the background, you can queue a callback
for when the process completes while reading output and writing input as the
process runs.

Below is a contrived example using a simple shell script to read lines from
`stdin` and write them back to `stdout`:

@[code js](@src/guides/gio/subprocesses/gioSubprocessCommunicate.js)

[communicate]: https://gjs-docs.gnome.org/gio20/gio.subprocess#method-communicate
[communicate_utf8]: https://gjs-docs.gnome.org/gio20/gio.subprocess#method-communicate_utf8

### Extra Tips

There are a few extra tricks you can use when working with `Gio.Subprocess`.

#### Cancellable Processes

`Gio.Subprocess` implements the [`Gio.Initable`][initable] interface, which
allows for failable initialization. You may find passing a cancellable useful to
prevent the process from starting if already cancelled, or connecting to it to
call [`Gio.Subprocess.force_exit()`][force_exit] if triggered later:

@[code js](@src/guides/gio/subprocesses/gioSubprocessExecCancellable.js)

#### Command Line Parsing

If you happen to have the command line as a single string, you can use the
[`GLib.shell_parse_argv()`][shell_parse_argv] function to parse it as a list of
strings to pass to `Gio.Subprocess`. This function can handle most common shell
quoting, but may fail on some more complex usage.

@[code js](@src/guides/gio/subprocesses/glibShellParseArgv.js)

[shell_parse_argv]: https://gjs-docs.gnome.org/glib20/glib.shell_parse_argv

#### Error handling

The error codes returned by `Gio.Subprocess.get_exit_status()` are not the
typical errors return by Gio functions. They can translated with the function
[`Gio.io_error_from_errno()`][io_error_from_errno] and augmented with output
from `stderr` or [`GLib.strerror()`][strerror] if that's not available:

```js
proc.communicate_utf8_async(null, null, (proc, res) => {
    try {
        let [, stdout, stderr] = proc.communicate_utf8_finish(res);
        let status = proc.get_exit_status();

        if (status !== 0) {
            throw new Gio.IOErrorEnum({
                code: Gio.io_error_from_errno(status),
                message: stderr ? stderr.trim() : GLib.strerror(status)
            });
        }

        log(`SUCCESS: ${stdout.trim()}`);
    } catch (e) {
        logError(e);
    }
});
```

[io_error_from_errno]: https://gjs-docs.gnome.org/gio20/gio.io_error_from_errno
[strerror]: https://gjs-docs.gnome.org/glib20/glib.strerror

## GSubprocessLauncher

[`Gio.SubprocessLauncher`][gsubprocesslauncher] is a re-usable object you can
use to spawn processes. You can set the flags at construction, then just call
`Gio.SubprocessLauncher.spawnv()` with your arguments any time you want to
spawn a process.

It also allows you to designate files for input and output, change the working
directory and set or modify environment variables, which is expecially useful
for spawning shell scripts.

In every other way, the returned object is a regular `Gio.Subprocess` object
and you can still call methods like [`communicate_utf8()`][communicate_utf8],
[`wait_check()`][wait_check] and [`force_exit()`][force_exit] on it.

```js
'use strict';

const GLib = imports.gi.GLib;
const Gio = imports.gi.Gio;


let loop = GLib.MainLoop.new(null, false);

let launcher = new Gio.SubprocessLauncher({
    flags: (Gio.SubprocessFlags.STDIN_PIPE |
            Gio.SubprocessFlags.STDOUT_PIPE |
            Gio.SubprocessFlags.STDERR_PIPE)
});

// Set a custom ENV variable, which could be used in shell scripts
launcher.setenv("MY_VAR", "1", false);

// Log any errors to a file
launcher.set_stderr_file_path("error.log");

// Spawn as many processes with this launcher as you want
let proc1 = launcher.spawnv(['ls', '/']);
let proc2 = launcher.spawnv(['/home/me/script.sh']);

loop.run();
```

[gsubprocesslauncher]: https://gjs-docs.gnome.org/gio20/gio.subprocesslauncher
[force_exit]: https://gjs-docs.gnome.org/gio20/gio.subprocess#method-force_exit


## Complete Examples

Below is a few more complete, Promise-wrapped functions you can use in your
code. The advantages here over `GLib.spawn_command_line_async()` are checking
the process actually completes successfully, the ability to stop it at any time,
and notification when it does or improved errors when it doesn't.

```js
'use strict';

const GLib = imports.gi.GLib;
const Gio = imports.gi.Gio;


/**
 * Execute a command asynchronously and check the exit status.
 *
 * If given, @cancellable can be used to stop the process before it finishes.
 *
 * @param {string[]} argv - a list of string arguments
 * @param {Gio.Cancellable} [cancellable] - optional cancellable object
 * @returns {Promise<boolean>} - The process success
 */
async function execCheck(argv, cancellable = null) {
    let cancelId = 0;
    let proc = new Gio.Subprocess({
        argv: argv,
        flags: Gio.SubprocessFlags.NONE
    });
    proc.init(cancellable);

    if (cancellable instanceof Gio.Cancellable) {
        cancelId = cancellable.connect(() => proc.force_exit());
    }

    return new Promise((resolve, reject) => {
        proc.wait_check_async(null, (proc, res) => {
            try {
                if (!proc.wait_check_finish(res)) {
                    let status = proc.get_exit_status();

                    throw new Gio.IOErrorEnum({
                        code: Gio.io_error_from_errno(status),
                        message: GLib.strerror(status)
                    });
                }

                resolve();
            } catch (e) {
                reject(e);
            } finally {
                if (cancelId > 0) {
                    cancellable.disconnect(cancelId);
                }
            }
        });
    });
}


/**
 * Execute a command asynchronously and return the output from `stdout` on
 * success or throw an error with output from `stderr` on failure.
 *
 * If given, @input will be passed to `stdin` and @cancellable can be used to
 * stop the process before it finishes.
 *
 * @param {string[]} argv - a list of string arguments
 * @param {string} [input] - Input to write to `stdin` or %null to ignore
 * @param {Gio.Cancellable} [cancellable] - optional cancellable object
 * @returns {Promise<string>} - The process output
 */
async function execCommunicate(argv, input = null, cancellable = null) {
    let cancelId = 0;
    let flags = (Gio.SubprocessFlags.STDOUT_PIPE |
                 Gio.SubprocessFlags.STDERR_PIPE);

    if (input !== null)
        flags |= Gio.SubprocessFlags.STDIN_PIPE;

    let proc = new Gio.Subprocess({
        argv: argv,
        flags: flags
    });
    proc.init(cancellable);

    if (cancellable instanceof Gio.Cancellable) {
        cancelId = cancellable.connect(() => proc.force_exit());
    }

    return new Promise((resolve, reject) => {
        proc.communicate_utf8_async(input, null, (proc, res) => {
            try {
                let [, stdout, stderr] = proc.communicate_utf8_finish(res);
                let status = proc.get_exit_status();

                if (status !== 0) {
                    throw new Gio.IOErrorEnum({
                        code: Gio.io_error_from_errno(status),
                        message: stderr ? stderr.trim() : GLib.strerror(status)
                    });
                }

                resolve(stdout.trim());
            } catch (e) {
                reject(e);
            } finally {
                if (cancelId > 0) {
                    cancellable.disconnect(cancelId);
                }
            }
        });
    });
}
```

