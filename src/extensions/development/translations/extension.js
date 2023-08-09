import St from 'gi://St';

import {Extension, gettext as _, ngettext, pgettext} from 'resource:///org/gnome/shell/js/extensions/extension.js';
import * as Main from 'resource:///org/gnome/shell/js/main.js';
import * as PanelMenu from 'resource:///org/gnome/shell/js/panelMenu.js';


export default class ExampleExtension extends Extension {
    _showNotification() {
        this._count += 1;

        // A regular translatable string is marked with the `_()` function
        const title = _('Notification');

        // A "countable" string is marked with the `ngettext()` function
        const body = ngettext('You have been notified %d time',
            'You have been notified %d times',
            this._count).format(this._count);

        Main.notify(title, body);
    }

    enable() {
        this._count = 0;

        // Create a panel button
        const indicatorName = `${this.metadata.name} Indicator`;
        this._indicator = new PanelMenu.Button(0.0, indicatorName, false);

        // Add an icon
        const icon = new St.Icon({
            icon_name: 'face-laugh-symbolic',
            style_class: 'system-status-icon',
        });
        this._indicator.add_child(icon);

        // A string needing more context is marked with `pgettext()`
        this._indicator.menu.addAction(pgettext('menu item', 'Notify'),
            this._showNotification.bind(this));

        // Add the indicator to the panel
        Main.panel.addToStatusArea(indicatorName, this._indicator);
    }

    disable() {
        this._indicator?.destroy();
        this._indicator = null;
    }
}
