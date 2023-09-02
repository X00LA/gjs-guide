---
title: Style Guide
---
# Style Guide

This guide documents how to use the official GJS ESlint configuration, as well
as other preferred styles that can't be expressed by a linter configuration.

It also includes a basic introduction to setting up a project to use
`.eslintrc.yml` and `.editorconfig` files, to help reduce manual work
for developers.

## ESLint

[ESLint] is a well known linter for JavaScript, and very configurable. Although
there are other linters available, both GJS and GNOME Shell currently use ESLint
for static analysis and formatting.

It is recommended that you use the [official `.eslintrc.yml`] available in
the GJS repository. This includes rules for syntax specific to GJS, and warnings
about deprecated features like `Lang`.

[ESLint]: https://eslint.org
[official `.eslintrc.yml`]: https://gitlab.gnome.org/GNOME/gjs/blob/master/.eslintrc.yml

### Configuration

::: tip
GNOME Shell includes one additional global variable called [`global`].
:::

If you decide to build your own, you can use the configuration below as a
starting point. It includes restrictions for deprecated syntax in GJS and a
list of all the global variables for the environment.

@[code yml](@src/guides/gjs/style-guide/.eslintrc.yml)

[`global`]: https://gjs-docs.gnome.org/shell13/shell.global

### Overrides

::: tip
GNOME Shell includes a set of overrides in [`eslintrc-shell.yml`], which is
merged with the GJS configuration.
:::

It's not unexpected for developers to have their own preferences for code style,
and adding a small `overrides` section below the official configuration let's
you diverge as little as possible from official recommendations.

@[code yml](@src/guides/gjs/style-guide/.eslintrc.overrides.yml)

[`eslintrc-shell.yml`]: https://gitlab.gnome.org/GNOME/gnome-shell/blob/main/lint/eslintrc-shell.yml

### Continuous Integration

In most projects, it is recommended practice to run tests on every pull request
before merging into the main branch. Below are two example CI configurations
for running ESLint with GitLab and GitHub.

::: details GitLab (<code>.gitlab-ci.yml</code>)
@[code yml](@src/guides/gjs/style-guide/.gitlab-ci.yml)
:::

::: details GitHub (<code>.github/workflows/eslint.yml</code>)
@[code yml](@src/guides/gjs/style-guide/eslint.yml)
:::

## Prettier

[Prettier] is another popular tool for JavaScript projects, renowned for its
lack of options. It focuses specifically on formatting code, and won't catch
logic errors or anti-patterns like ESLint.

Below is a sample configuration (with almost all available options), set to
resemble the style from the official ESLint configuration:

@[code yml](@src/guides/gjs/style-guide/.prettierrc.yml)

[Prettier]: https://prettier.io

## EditorConfig

[EditorConfig] is a more general formatting tool, targeted directly at IDEs
like GNOME Builder and VSCode. It's used to tell an editor to trim trailing
whitespace, what indentation to use, and other similar preferences.

Below is the `.editorconfig` file used in the GJS project:

@[code{6-17} ini](@src/guides/gjs/style-guide/.editorconfig)

[EditorConfig]: https://editorconfig.org/

## Code Conventions

The following guidelines are general recommendations and coding conventions
followed by many GJS projects. As general rule, you should take advantage of
modern language features, both in JavaScript and GJS.

### Files and Imports

::: tip
GJS has supported ESModules since GNOME 40, and GNOME Shell extensions are
required to use them since GNOME 45.
:::

JavaScript file names should be `lowerCamelCase` with a `.js` extension, while
directories should be short and `lowercase`:

```sh:no-line-numbers
js/misc/extensionSystem.js
js/ui/panel.js
```

Use `CamelCase` when importing modules and classes

```js:no-line-numbers
import * as Util from 'resource:///gjs/guide/Example/js/util.js';
```

Keep library, module and local imports separated by a single line.

```js:no-line-numbers
import Gio from 'gi://Gio';

import * as Main from 'resource:///org/gnome/shell/ui/main.js';

import * as Util from './lib/util.js';
```

### GObject

::: tip
See [GObject Basics](../gobject/basics.md) for more details about using GObject
in JavaScript.
:::

#### Properties

When possible, set all properties when constructing an object, which is cleaner
and avoids extra property notifications.

@[code{7-9} js:no-line-numbers](@src/guides/gjs/style-guide/gobject.js)

Using `camelCase` property accessors is preferred by many GNOME projects. GJS
can automatically convert GObject property names, except when used as a string.

@[code{11-14} js:no-line-numbers](@src/guides/gjs/style-guide/gobject.js)

#### Asynchronous Operations

Use [`Gio._promisify()`](asynchronous-programming.md#promisify-helper) to enable
`async`/`await` with asynchronous methods in platform libraries:

```js:no-line-numbers
import GLib from 'gi://GLib';
import Gio from 'gi://Gio';

Gio._promisify(Gio.File.prototype, 'delete_async');

const file = Gio.File.new_for_path('file.txt');
await file.delete_async(GLib.PRIORITY_DEFAULT, null /* cancellable */);
```

### JavaScript

#### Variables and Exports

Use  `const` when the value will be bound to a static value, and `let` when you
need a mutable variable:

@[code{8-15} js:no-line-numbers](@src/guides/gjs/style-guide/javascript.js)

The `var` statement should be avoided, since it has unexpected behavior like
[hoisting]. Although it was used in older code to make members of a script
public, `export` should now be used in all new code:

@[code{18-24} js:no-line-numbers](@src/guides/gjs/style-guide/javascript.js)

[hoisting]: https://developer.mozilla.org/docs/Web/JavaScript/Reference/Statements/var#hoisting

#### Classes and Functions

Define classes with [`class`] and override the standard `constructor()` when
subclassing GObject classes:

@[code{30-44} js:no-line-numbers](@src/guides/gjs/style-guide/javascript.js)

Use [arrow functions] for inline callbacks and [`Function.prototype.bind()`]
for larger functions.

@[code{47-64} js:no-line-numbers](@src/guides/gjs/style-guide/javascript.js)

[`class`]: https://developer.mozilla.org/docs/Web/JavaScript/Reference/Classes
[arrow functions]: https://developer.mozilla.org/docs/Web/JavaScript/Reference/Functions/Arrow_functions
[`Function.prototype.bind()`]: https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Function/bind
