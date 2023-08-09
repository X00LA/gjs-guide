import St from 'gi://St';

import {Extension, gettext as _} from 'resource:///org/gnome/shell/js/extensions/extension.js';
import * as Main from 'resource:///org/gnome/shell/js/main.js';
import * as PanelMenu from 'resource:///org/gnome/shell/js/panelMenu.js';


export default class ExampleExtension extends Extension {
    constructor(metadata) {
        super(metadata);

        this._indicator = null;
    }

    enable() {
        // Create a panel button
        const indicatorName = _('%s Indicator').format(this.metadata.name);
        this._indicator = new PanelMenu.Button(0.0, indicatorName, false);

        // Add an icon
        const icon = new St.Icon({
            icon_name: 'face-laugh-symbolic',
            style_class: 'system-status-icon',
        });
        this._indicator.add_child(icon);

        // `Main.panel` is the actual panel you see at the top of the screen,
        // not a class constructor.
        Main.panel.addToStatusArea(indicatorName, this._indicator);
    }

    // REMINDER: It's required for extensions to clean up after themselves when
    // they are disabled. This is required for approval during review!
    disable() {
        this._indicator?.destroy();
        this._indicator = null;
    }
}
