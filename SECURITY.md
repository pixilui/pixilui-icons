# Security

## Report a problem

Please don't open a public issue. Tell us privately, either way:

- on GitHub: [report a vulnerability](https://github.com/pixilui/pixilui-icons/security/advisories/new), or
- by email: hello@pixilui.com, with "Security" in the subject.

Say which file it is, what someone could do with it, and the smallest steps that show it. We'll answer within a few days. When the fix is out we credit you, unless you'd rather we didn't.

## What we want to hear about

- An icon file that runs a script, loads anything from another address, or changes the page outside itself
- Something in the `@pixilui/icons` package, the skill's scripts or a file served from https://icons.pixilui.com that isn't what this repository shows
- A key, token or private detail that was committed here

## What is safe by design

- Icons are shapes and CSS. They hold no script, no links and nothing that loads from the network, and every release is checked for that.
- The package has no dependencies of its own and runs nothing when it is installed.
- Skill scanners may warn that the skill names an outside address. It is https://icons.pixilui.com, our own site, where the icon files are.

## Versions

Fixes go into the latest release. If you copied an icon's source into your app, add it again to get the fix.
