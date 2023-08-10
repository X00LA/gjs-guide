---
title: Getting Started
---

# Getting Started

This page will guide you through setting up a basic development environment and
creating a new extension. If this is your first extension, it is recommended
that you use the `gnome-extensions` tool.

## GNOME Extensions Tool

::: tip
The `gnome-extensions create` command can be run from any directory, because it
will always create the extension in `~/.local/share/gnome-shell/extensions`.
:::

GNOME Shell ships with a program you can use to create a skeleton extension by
running `gnome-extensions create`.

Instead of passing options on the command line, you can start creating an
extension interactively:

```sh
$ gnome-extensions create --interactive
```

1. **Choose a name:**

   ```sh
   Name should be a very short (ideally descriptive) string.
   Examples are: “Click To Focus”, “Adblock”, “Shell Window Shrinker”
   Name: Example Extension
   ```

2. **Choose a description:**

   ```sh
   Description is a single-sentence explanation of what your extension does.
   Examples are: “Make windows visible on click”, “Block advertisement popups”, “Animate windows shrinking on minimize”
   Description: An extension serving as an example
   ```

3. **Choose a UUID for your extension:**

   ```sh
   UUID is a globally-unique identifier for your extension.
   This should be in the format of an email address (clicktofocus@janedoe.example.com)
   UUID: example@gjs.guide
   ```

4. **Choose the starting template:**

   ```sh
   Choose one of the available templates:
   1) Plain       –  An empty extension
   2) Indicator   –  Add an icon to the top bar
   Template [1-2]: 1
   ```

The whole process looks like this on the command line:

```sh
$ gnome-extensions create --interactive
Name should be a very short (ideally descriptive) string.
Examples are: “Click To Focus”, “Adblock”, “Shell Window Shrinker”
Name: Example Extension

Description is a single-sentence explanation of what your extension does.
Examples are: “Make windows visible on click”, “Block advertisement popups”, “Animate windows shrinking on minimize”
Description: An extension serving as an example

UUID is a globally-unique identifier for your extension.
This should be in the format of an email address (clicktofocus@janedoe.example.com)
UUID: example@gjs.guide

Choose one of the available templates:
1) Plain       –  An empty extension
2) Indicator   –  Add an icon to the top bar
Template [1-2]: 1
```

Once you finish the last step, the extension template will be created and opened
in an editor.

## Manual Creation

Start by creating an extension directory, then open the two required files in
`gedit` or another editor:

```sh
$ mkdir -p ~/.local/share/gnome-shell/extensions/example@gjs.guide
$ cd ~/.local/share/gnome-shell/extensions/example@gjs.guide
$ gedit extension.js metadata.json &
```

Populate `extension.js` and `metadata.json` with the basic requirements,
remembering that `uuid` MUST match the directory name of your extension:

### `metadata.json`

@[code json](@src/extensions/development/creating/metadata.json)

### `extension.js`

::: warning
GNOME Shell and Extensions use ESModules as of GNOME 45. Please see the
[Legacy Documentation][legacy-extension] for previous versions.
:::

@[code js](@src/extensions/development/creating/extension.js)

[legacy-extension]: ../upgrading/legacy-documentation.md#extension

## Enabling the Extension

::: tip
For more information about loading and debugging GNOME Shell extensions,
see the [Debugging](debugging.html) page.
:::

Depending on whether you are running a Wayland session or an X11 session, we
will prepare a simple debugging environment. For either session type, start by
opening a new terminal, such as GNOME Terminal or GNOME Console.

- **Wayland Sessions**

    Execute the following command, which will start a nested instance of GNOME
    Shell:

    ```sh
    $ dbus-run-session -- gnome-shell --nested --wayland
    ```
    
    Once the new process start, any output from the nested session will be
    printed in the same terminal.

- **X11 Sessions**

    Start by executing the following command, which will monitor the output of
    GNOME Shell:

    ```sh
    $ journalctl -f -o cat /usr/bin/gnome-shell
    ```
    
    Then press `Alt`+`F2` to open the *Run a Command* dialog, then run the
    built-in command `restart` to have GNOME Shell load your extension.

Now that you're prepared to debug any problems with your extension, use the
`gnome-extensions` tool to enable your extension by running the following command:

```sh
$ gnome-extensions enable example@gjs.guide
```

In case of Wayland, execute the above command in a terminal started from within
the nested Gnome Shell instance. The extension will not be visible in a shell
started from your host session, unless you log out and log in first.

After this is done you should see something like the following in the log:

```sh
GNOME Shell started at Sat Aug 22 2020 07:14:35 GMT-0800 (PST)
initializing Example Extension version 1
enabling Example Extension version 1
```

Note that there might be lots of other logs from GNOME Shell as well, and the
messages from your extension might be buried within them.
