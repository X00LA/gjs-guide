import * as PopupMenu from 'resource:///org/gnome/shell/ui/popupMenu.js';


const menuItem = new PopupMenu.PopupMenuItem('Item Label',
    {});

// Setting the label
menuItem.label.text = 'New Label';
