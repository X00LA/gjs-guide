import GLib from 'gi://GLib';
import Gio from 'gi://Gio';


try {
    const proc = Gio.Subprocess.new(['ls', '/'],
        Gio.SubprocessFlags.NONE);

    const [, stdout, stderr] = await proc.communicate_utf8_async(null, null);
    const status = proc.get_exit_status();

    if (status !== 0) {
        throw new Gio.IOErrorEnum({
            code: Gio.io_error_from_errno(status),
            message: stderr ? stderr.trim() : GLib.strerror(status),
        });
    }

    console.log(`SUCCESS: ${stdout.trim()}`);
} catch (e) {
    logError(e);
}
