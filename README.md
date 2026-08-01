# ComicQuestRPG

A small static RPG prototype for Comic Quest.

## Current Build

The comic selector starts at:

```text
index.html
```

Issue #0 is the current playable demo:

```text
issue-0.html
```

Issue #1 has a playable concept page:

```text
issue-1.html
```

The extra pocket-check page is:

```text
one-cig.html
```

The temporary Lab Zero menu unlock page is:

```text
lab-zero.html
```

## Current Art

The comic selector uses this shelf image:

```text
assets/ComicShelf.png
```

Issue #1 uses these concept images:

```text
assets/Issue #1/Ark Zero.png
assets/Issue #1/Arkextspace.png
assets/Issue #1/Cosmonaut.png
```

Issue #1 also has cropped playable panel assets in:

```text
assets/Issue #1/panels/
```

Issue #0 uses this image:

```text
assets/Issue #0/littlewing-lab.png
```

Issue #0 now also has a source comic sheet, a codex tag, and cropped playable panels:

```text
assets/Issue #0/issue #0.png
assets/Issue #0/crickettag.png
assets/Issue #0/panels/
```

Current export:

```text
700 x 564 pixels
PNG
```

To swap the picture, replace that file with a new image using the same name. That is the safest option because no code changes are needed.

## Recommended Production Art

When the comic panel art is final, keep a high-quality source file outside the repo and export a game-ready copy into `assets/`.

Suggested target:

```text
1600 x 900 pixels
WebP preferred for final web builds
PNG is fine when browser/local preview reliability matters
```

Use lowercase file names with hyphens:

```text
littlewing-lab.png
comicquest-intro.webp
labzero-door.webp
```

Avoid spaces in file names. Spaces work sometimes, but they make links easier to break.

## Cleanup Notes

The old `characters.html`, `inventory.html`, `quests.html`, and `map.html` redirect pages were removed. The current build keeps only pages that are part of the active prototype, plus `lab-zero.html` as the win-condition handoff.
