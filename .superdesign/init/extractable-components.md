# Extractable components

## ArchiveHeader
- Source: research/poe2-1.0/builder-view.cjs
- Category: layout
- Description: II text/CSS mark, PoE2 빌드 아카이브 name, timestamp, print control.
- Props: homeHref (string, default #pane-summary).
- Hardcoded: existing mark, labels, typefaces, palette. There is no appropriate local logo asset.

## ArchiveNavigation
- Source: research/poe2-1.0/presentation.cjs
- Category: layout
- Description: eleven horizontal report tabs with active state and mobile horizontal scrolling.
- Props: activeItem (string, default summary).
- Hardcoded: labels, target hash values, colors and styling.

Basic search/input/card/badge primitives remain inline; no extraction needed.
