---
title: Port Extensions to GNOME Shell 44
---
# Port Extensions to GNOME Shell 44

## Gsettings Schema

GNOME Shell 44 can compile the GSettings Schemas file(s) while installing the extension package.

In case you are using your own GSettings Schemas, you **MUST** only include the `schemas/org.gnome.shell.extensions.<schema-id>.gschema.xml` file(s) and avoid shipping the `gschemas.compiled` in the package (if your extension is only supporting GNOME Shell 44 and later).

