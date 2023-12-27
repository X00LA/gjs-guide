import * as Main from 'resource:///org/gnome/shell/ui/main.js';


try {
    throw Error('File not found');
} catch (e) {
    Main.notifyError('Failed to load configuration', e.message);
}
