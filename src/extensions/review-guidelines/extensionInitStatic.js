import {Extension} from 'resource:///org/gnome/shell/extensions/extension.js';

// Extensions **MAY** create static objects and arrays in the module scope
const FOOBAR_VARIANTS = [
    'foo',
    'bar',
    'baz',
    'qux',
];

const FoobarState = {
    DEFAULT: 0,
    CHANGED: 1,
};

const Foobar = class {
    state = FoobarState.DEFAULT;
};

let DEFAULT_FOOBAR = null;

export default class ExampleExtension extends Extension {
    constructor(metadata) {
        super(metadata);

        // Extensions **MAY** create and store a reasonable amount of static
        // data during initialization
        this._state = {
            enabled: false,
        };
    }

    enable() {
        // Extensions **MAY** construct instances of classes and assign them
        // to variables in the module scope
        if (DEFAULT_FOOBAR === null)
            DEFAULT_FOOBAR = new Foobar();

        this._state.enabled = true;
    }

    disable() {
        // Extensions **MUST** destroy instances of classes assigned to
        // variables in the module scope
        if (DEFAULT_FOOBAR instanceof Foobar)
            DEFAULT_FOOBAR = null;

        this._state.enabled = false;
    }
}
