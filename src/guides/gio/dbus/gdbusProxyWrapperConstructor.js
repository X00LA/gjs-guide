const {Gio} = imports.gi;


// Synchronous, blocking method
const proxy = TextProxy(Gio.DBus.session, 'guide.gjs.Test', '/guide/gjs/Test');

// Asynchronous, non-blocking method (Promise-wrapped)
function createTestProxyAsync(cancellable = null, flags = Gio.DBusProxyFlags.NONE) {
    return new Promise((resolve, reject) => {
        TestProxy(
            Gio.DBus.session,
            'guide.gjs.Test',
            '/guide/gjs/Test'
            (proxy, error) => {
                if (error === null)
                    resolve(proxy);
                else
                    reject(error);
            },
            cancellable,
            flags
        );
    });
}
