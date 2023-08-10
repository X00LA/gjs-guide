---
title: Translations
---
# Translations

[Gettext] is a localization framework for writing multi-lingual applications
that can also be used in GNOME Shell extensions.

Preparing your extension for Gettext allows your users to contribute localized
translations. More information and guides to translating can be found on the
[GNOME Translation Project](https://wiki.gnome.org/TranslationProject) wiki.

[Gettext]: https://en.wikipedia.org/wiki/Gettext

## Preparing an Extension

Start by creating a `po` directory for the translation template and translated
languages:

```sh
$ cd ~/.local/share/gnome-shell/extensions
$ mkdir example@gjs.guide/po
```

## Initializing Translations

The recommended method for initializing translations is by defining the
[`gettext-domain`] key in `metadata.json`. This allows GNOME Shell to
automatically initialize translations when your extension is loaded.

@[code json](@src/extensions/development/translations/metadata.json)

Otherwise, you should call `ExtensionBase.initTranslations()` in the
`constructor()` of the `Extension` subclass:

@[code js](@src/extensions/development/translations/initTranslationsExtension.js)

If your extension has preferences, you should do the same in the `constructor()`
for the subclass of `ExtensionPreferences`:

@[code js](@src/extensions/development/translations/initTranslationsPreferences.js)

[`gettext-domain`]: ../../overview/anatomy.md#gettext-domain

## Marking Strings for Translation

::: tip
The `format()` function (see [`printf`]) is available for all strings, but
should only be used with `ngettext()`. In all other cases you should use
JavaScript's [Template Literals].
:::

You also need to tell Gettext what strings need to be translated. Gettext
functions retrieve the translation during run-time, but also mark strings as
translatable for the scanner.

* **`gettext()`**

  This function is the most commonly used function, and is passed a single string.

* **`ngettext()`**

  This function is the other function you are likely to use, and is meant for
  strings that may or may not be plural like *"1 Apple"* and *"2 Apples"*.

* **`pgettext()`**

  This function is less common, but necessary for situations where the
  translator may require context for the string. For example, irregular verbs
  like *"Read"* in English, or two elements like a window title and a button
  which use the same word (e.g. *"Restart"*).

@[code js](@src/extensions/development/translations/extension.js)

[`printf`]: https://wikipedia.org/wiki/Printf_format_string
[Template Literals]: https://developer.mozilla.org/docs/Web/JavaScript/Reference/Template_literals

## Scanning for Translatable Strings

Gettext uses a POT file (portable object template) to store a list of all the
translatable strings. You can generate the POT file by scanning your extension's
source code with `xgettext`:

```sh
$ cd ~/.local/share/gnome-shell/extensions/example@gjs.guide
$ xgettext --from-code=UTF-8 --output=po/example.pot *.js
```

Translators can use the `.pot` file to create a `.po` file translated for their
language with a program like [Gtranslator] or [POEdit].

[Gtranslator]: https://flathub.org/apps/details/org.gnome.Gtranslator
[POEdit]: https://flathub.org/apps/details/net.poedit.Poedit

## Packing an Extension with Translations

Using the `gnome-extensions` tool makes it easy to compile and include the
translations with your extension. Simply pass the relative directory `po` to
the `--podir` option when packing your extension:

```sh
$ gnome-extensions pack --podir=po example@gjs.guide
```

[format-module]: https://gitlab.gnome.org/GNOME/gjs/blob/master/doc/Modules.md#format

