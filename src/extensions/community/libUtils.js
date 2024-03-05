// SPDX-License-Identifier: GPL-2.0-or-later
// SPDX-FileCopyrightText: GNOME Extensions Community
import Gio from 'gi://Gio';
import GLib from 'gi://GLib';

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
 * @throws {Gio.IOErrorEnum} - Error codes returned by GIO functions with the message from stderr
 */
export async function execCommunicate(argv, input = null, cancellable = null) {
    let cancelId = 0;
    let flags = Gio.SubprocessFlags.STDOUT_PIPE | Gio.SubprocessFlags.STDERR_PIPE;

    if (input !== null)
        flags |= Gio.SubprocessFlags.STDIN_PIPE;

    const proc = new Gio.Subprocess({
        argv,
        flags,
    });

    proc.init(cancellable);

    if (cancellable instanceof Gio.Cancellable)
        cancelId = cancellable.connect(() => proc.force_exit());

    const completeInvocation = await new Promise((resolve, reject) => {
        const closure = (subProc, res) => {
            try {
                let [, stdout, stderr] = subProc.communicate_utf8_finish(res);
                const status = subProc.get_exit_status();

                if (status !== 0) {
                    throw new Gio.IOErrorEnum({
                        code: Gio.io_error_from_errno(status),
                        message: stderr ? stderr.trim() : GLib.strerror(status),
                    });
                }

                resolve(stdout.trim());
            } catch (e) {
                reject(e);
            } finally {
                if (cancelId > 0)
                    cancellable.disconnect(cancelId);
            }
        };

        proc.communicate_utf8_async(input, null, closure);
    });

    return completeInvocation;
}
