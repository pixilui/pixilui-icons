# Contributing

## Ask for an icon

Use [the request form](https://github.com/pixilui/pixilui-icons/issues/new?template=icon_request.yml). Tell us the object and where you'll use it. That is enough, and it's the most useful thing you can send.

## Fix one

If an icon looks wrong or moves badly, [report it](https://github.com/pixilui/pixilui-icons/issues/new?template=bug_report.yml) with its name and a screenshot or a recording.

## Draw one

1. Search the set first. Two drawings of the same idea make both harder to find.
2. Read [the drawing rules](./skills/pixilui-icons/drawing.md): the grid, the line, the three beats of a move.
3. Save it as `svg/<id>.svg`.
4. Check the file, then look at it beside ours:

   ```bash
   node skills/pixilui-icons/scripts/check.mjs svg/<id>.svg
   node skills/pixilui-icons/scripts/preview.mjs svg/<id>.svg
   ```

5. Open a pull request with that one file and a picture from the preview.

This repository is written from our source on every release, so we don't merge pull requests here. An icon we take goes into the source, ships in the next release, and is credited to you in its notes.

Draw it yourself. Don't trace or convert an icon from another set, even a free one. By sending an icon you agree that it is released under this repository's [MIT license](./LICENSE).

## Logos

Each logo belongs to its company, so we never redraw one. To ask for a logo, link to the company's own brand page. If a logo is yours and you want it changed or removed, write to hello@pixilui.com.

## Conduct

Everyone here follows the [code of conduct](./CODE_OF_CONDUCT.md).
