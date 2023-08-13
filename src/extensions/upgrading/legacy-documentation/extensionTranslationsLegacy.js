const Gettext = imports.gettext;
const St = imports.gi.St;

const ExtensionUtils = imports.misc.extensionUtils;
const Me = ExtensionUtils.getCurrentExtension();
const Main = imports.ui.main;
const PanelMenu = imports.ui.panelMenu;


// This creates an object with functions for marking strings as translatable.
// You must pass the same domain as `ExtensionUtils.initTranslations()`.
const Domain = Gettext.domain(Me.metadata.uuid);

// These are the two most commonly used Gettext functions. The `gettext()`
// function is often aliased as `_()`
const _ = Domain.gettext;
const ngettext = Domain.ngettext;


class Extension {
    constructor() {
        this._indicator = null;
        this._count = 0;
    }

    _showNotification() {
        this._count += 1;

        // A regular translatable string is marked with the `_()` function
        let title = _('A Notification');

        // A "countable" string is marked with the `ngettext()` function
        let body = ngettext(
            'You have been notified %d time',
            'You have been notified %d times',
            this._count
        ).format(this._count);

        Main.notify(title, body);
    }

    enable() {
        let indicatorName = `${Me.metadata.name} Indicator`;

        // Create a panel button
        this._indicator = new PanelMenu.Button(0.0, indicatorName, false);

        // Add an icon
        let icon = new St.Icon({
            icon_name: 'face-laugh-symbolic',
            style_class: 'system-status-icon',
        });
        this._indicator.add_child(icon);

        // Add a menu item that shows a notification.
        this._indicator.menu.addAction(
            _('Show Notification'),
            this._showNotification.bind(this)
        );

        // Add the indicator to the panel
        Main.panel.addToStatusArea(indicatorName, this._indicator);
    }

    disable() {
        log(`disabling ${Me.metadata.name}`);

        this._indicator.destroy();
        this._indicator = null;
    }
}


function init() {
    log(`initializing ${Me.metadata.name}`);

    // ExtensionUtils has a convenient function for doing this
    ExtensionUtils.initTranslations(Me.metadata.uuid);

    return new Extension();
}
