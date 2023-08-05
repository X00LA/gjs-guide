import GLib from 'gi://GLib';

const Main = imports.ui.Main;
const PanelMenu = imports.ui.panelMenu;


let indicators = {};

function enable() {
    const indicator1 = new PanelMenu.Button(0.0, 'MyIndicator1', false);
    const indicator2 = new PanelMenu.Button(0.0, 'MyIndicator2', false);

    Main.panel.addToStatusArea(GLib.uuid_string_random(), indicator1);
    Main.panel.addToStatusArea(GLib.uuid_string_random(), indicator2);

    indicators['MyIndicator1'] = indicator1;
    indicators['MyIndicator1'] = indicator2;
}

function disable() {
    for (const [name, indicator] of Object.entries(indicators))
        indicator.destroy();

    indicators = {};
}
