/* eslint-disable no-plusplus */
/* eslint-disable no-underscore-dangle */
/* eslint-disable no-console */
/* eslint-disable no-unused-vars */
/* eslint-disable no-undef */
// eslint-disable-next-line no-unused-vars, no-undef
const {GLib, Gio, Clutter} = imports.gi;
// eslint-disable-next-line no-undef
const Main = imports.ui.main;
const {St} = imports.gi;
const {GObject} = imports.gi;
const PanelMenu = imports.ui.panelMenu;
const PopupMenu = imports.ui.popupMenu;

const ExtensionUtils = imports.misc.extensionUtils;
const Me = ExtensionUtils.getCurrentExtension();

class Extension {
    constructor() {
    // eslint-disable-next-line no-underscore-dangle
        this._indicator = null;
    }

    enable() {
        console.log(`enabling ${Me.metadata.name}`);

        const indicatorName = `${Me.metadata.name} Indicator`;

        // Create a panel button
        this._indicator = new PanelMenu.Button(0.0, indicatorName, false);

        // Add an icon
        const icon = new St.Icon({
            icon_name: 'face-laugh-symbolic',
            style_class: 'system-status-icon',
        });

        this._indicator.add_child(icon);

        const scrollView = new St.ScrollView({ });

        const section1 = new PopupMenu.PopupMenuSection();

        scrollView.add_actor(section1.actor);

        for (let i = 0; i < 30; i++) {
            const pmItem = new PopupMenu.PopupMenuItem(`This is item ${i}`, {});

            section1.addMenuItem(pmItem);
        }

        // `Main.panel` is the actual panel you see at the top of the screen,
        // not a class constructor.

        this._indicator.menu.box.add_child(scrollView);

        Main.panel.addToStatusArea(indicatorName, this._indicator);
    }

    // REMINDER: It's required for extensions to clean up after themselves when
    // they are disabled. This is required for approval during review!

    disable() {
        console.log(`disabling ${Me.metadata.name}`);

        this._indicator.destroy();
        this._indicator = null;
    }
}

function init() {
    console.log(`initializing ${Me.metadata.name}`);

    return new Extension();
}
