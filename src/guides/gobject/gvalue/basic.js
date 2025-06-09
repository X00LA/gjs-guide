import GObject from 'gi://GObject';

// #region gvalue-init
const booleanValue = new GObject.Value();

// Initialize it to hold a boolean
booleanValue.init(GObject.TYPE_BOOLEAN);
// #endregion gvalue-init

// #region gvalue-set
const stringValue = new GObject.Value();
stringValue.init(GObject.TYPE_STRING);

// Set and get the value contents
stringValue.set_string('string value');
console.log(stringValue.get_string());
// #endregion gvalue-set

// #region gvalue-ctor
const intValue = new GObject.Value(GObject.TYPE_INT, 1);
console.log(intValue.get_int());
// #endregion gvalue-ctor

// #region gvalue-check
const doubleValue = new GObject.Value();
doubleValue.init(GObject.TYPE_DOUBLE);

if (GObject.type_check_value_holds(doubleValue, GObject.TYPE_DOUBLE))
    console.log('GValue initialized to hold double values');

if (!GObject.type_check_value_holds(doubleValue, GObject.TYPE_STRING))
    console.log('GValue not initialized to hold string values');
// #endregion gvalue-check
