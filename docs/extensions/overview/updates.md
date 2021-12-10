---
title: Extension Updates
---
# Extension Updates

It is very common to hear questions and complaints about why extensions break or
otherwise stop working when GNOME Shell is updated. This page is intended to
help users understand what actually happens, why it happens and what can be done
about it.

At the time of writing this page, the available solutions to this problem are
not as ideal or complete as one would hope. It is important for the user
community to understand that all developers are users and that GNOME developers
are not oblivious or unsympathetic to these problems.

These obstacles affect all of us and many of the most popular third-party
extensions like AppIndicator, Dash-to-Dock, GSConnect and JustPerfection ar
developed and maintained by GNOME Foundation members.


## Supported Versions

After an update to GNOME Shell, it is not always clear whether an extension is
not being loaded because it does not support the new version or if the extension
has broken functionality because something it relies on has changed.

Every extension includes a `metadata.json` file which includes a list of GNOME
Shell versions that the developer has tested and officially supports. GNOME
Shell has a built-in setting that determines if it will check this list of
supported versions or if it will just load the extension unconditionally.

Starting with GNOME 3.22, this check was disabled because most extensions were
not breaking and it therefore had little benefit for users while being fairly
inconvenient. About five years later, it was agreed that this setting should be
re-enabled due to the significant changes in GNOME 40 and the number of
extensions that were likely to break as a result.


## Why Extensions Break

The question remains: why do extensions break? Unfortunately there are number of
misinformed explanations that circulate in the community about what causes this
to happen and why there is no stable Extension API.


### Monkey-patching

It is fairly well known that extensions work by way of patching GNOME Shell
during runtime; a process commonly referred to as monkey-patching. However,
there are actually two fairly distinct ways these patches work.

In the more invasive approach, existing code is replaced or modified in a way
that relies on the internal code of classes and functions to remain the same.
This allows for very new and different ideas to be realized by third-party
developers, often resulting in an exciting and novel user-experience.

In the less invasive approach, new UI elements such as panel buttons, menu items
and dialogs are simply added to the existing code base without changing the
underlying code base. These simple additions can add useful functionality and
present information from external programs, but come with very little risk of
breaking between releases.


### Extension API

The most common reaction to extensions breaking is to cite the lack of a stable
Extension API. Assuming the type of API being implied were possible, most
extension developers find this suggestion to be an unacceptable and restrictive
way to address the situation. This sentiment is frequently echoed by the authors
of our community's most beloved extensions.

Requests for a stable Extension API probably stem from the belief that for GNOME
Shell "extension" is just another name for "plugin" or "add-on", when in fact
extensions are just patches that are applied when they are enabled and reverted
when they are disabled.

Extensions that make less invasive changes are much closer to what are usually
called "add-ons". The reason these extensions rarely break is that they
generally take advantage of the stable library APIs that GNOME Shell itself is
built on.


## Third-party APIs

GNOME Shell has built-in support for a number of well-defined D-Bus APIs like
those for notifications, media players, the portals used by Flatpak applications
and even exposes basic control of the extension system.

Given the flexibility of the extension system, it is possible to create
extensions which expose other specialized APIs for developers to interface with
GNOME Shell. In fact, this is how the well known AppIndicator extension allows
applications to expose their status and a certain amount of interactivity as
panel buttons.

What makes these APIs different from a hypothetical Extension API is that each
one is specialized for a particular purpose, with strictly defined scope for
what they can be used for. In contrast, the GNOME Shell extension system must be
extremely generalized to allow developers the freedom to make simple additions
and explore novel and complex user experiences.


## GNOME Platform APIs

GNOME Shell is built on top of a stack of stable libraries, sometimes called the
GNOME Platform libraries. The relationship between GNOME Shell extensions and
these libraries is described briefly on the [Architecture](architecture.html)
page.

The most useful of the libraries for extension developers are Clutter and St
which comprise the GUI toolkit, Mutter which provides window and workspace
management and Shell which provides utilities for managing applications and
generally ties the three others together.

The core platform provided by the GLib, GObject and GIO libraries are stable.
The Clutter, Mutter, St and Shell libraries are quite stable, but not entirely
free from change. This is simply a reality of Wayland and the modern Linux
desktop still being a moving target.


## External Tools

> I'm leaving this section intentionally unwritten for the moment. I see this
> as a place to reference things like ESLint, our WIP on container/CI based
> tests and Evan's work on TypeScript and auto-documenting GNOME Shell's JS.
>
> I'm honestly just not sure what the current state of those all are, so
> suggestions very welcome here.


## References

* [Version validation disabled](https://gitlab.gnome.org/GNOME/gnome-shell/-/commit/5e0e3edc7be44c9e370604f1d3514efc37e68a94)
* [Version validation re-enabled](https://gitlab.gnome.org/GNOME/gnome-shell/-/commit/9a50240bbc83c4084b0c2577fe8ff712fcaf97c8)
