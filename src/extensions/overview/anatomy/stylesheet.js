const {GObject, St} = imports.gi;


// A standard StLabel
const label = new St.Label({
    text: 'LabelText',
    style_class: 'example-style',
});

// An StLabel subclass with `CssName` set to "ExampleLabel"
const ExampleLabel = GObject.registerClass({
    GTypeName: 'ExampleLabel',
    CssName: 'ExampleLabel',
}, class ExampleLabel extends St.Label {
});

const exampleLabel = new ExampleLabel({
    text: 'Label Text',
});
