import Gtk from 'gi://Gtk?version=4.0';

import {ExtensionPreferences, gettext as _} from 'resource:///org/gnome/Shell/Extensions/js/extensions/prefs.js';


export default class ExamplePreferences extends ExtensionPreferences {
    constructor(metadata) {
        super(metadata);

        this.initTranslations('example@gjs.guide');
    }

    getPreferencesWidget() {
        return new Gtk.Label({
            label: _('%s Preferences').format(this.metadata.name),
        });
    }
}
