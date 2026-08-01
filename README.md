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

Issue #1 uses cropped playable panel assets in:

```text
assets/Issue #1/panels/
```

Issue #0 uses cropped playable panels in:

```text
assets/Issue #0/panels/
```

Source sheets and backups can live outside the repo. The web build currently references only the shelf image and the issue panel folders.

To swap issue art, replace or add files inside the matching `panels/` folder and update that issue page's asset map.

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
