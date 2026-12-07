# PoE2 Research design system

## Product
A Korean-first evidence-based information explorer for Path of Exile 2 build designers. Primary job: find skills, supports, uniques, passives, mechanics and source evidence by keyword. This is a working research interface, not a sales page or build point-allocation calculator.

## Hard constraints
Keep all search scopes, Korean/English terms, exact gem tags AND/OR, version/status labels, 12 navigation tabs, both pagers, full effect disclosures, source links, image uncertainty labels, standalone unique/glossary routes, keyboard focus, and official-vs-preview ascendancy interaction. No hover/focus tooltips; node selection opens fixed details. Keep boss/mapping analysis separate. Do not invent values, usable skills, art, connections, release certainty or saved-build features.

## Visual identity
Keep source tokens: background #101216, panel #191c22, text #f0f2f5, muted #b3bbc7, gold #ebc587, border #3a404c, mint #9de0ba. Fonts: system sans-serif with Malgun Gothic Korean fallback; Georgia only for the source II mark. No new display fonts, gradients, neon colors, invented logos or generated game artwork. Existing identity is the original II CSS/text mark beside PoE2 빌드 아카이브; no appropriate Brand Asset logo exists. Reproduce that existing source identity. Use current verified CDN asset URLs unchanged.

## Scale and layout
Use a 4px grid and 8/12/16/24/32/48px spacing. Rectangular panels, fine warm borders, subtle radius 4-8px, readable ivory copy. Aim for faster scanning and compact controls, with clear hierarchy between search, filters and results. Maintain at least 44px touch targets on mobile and visible gold keyboard focus. Body 14-15px, small metadata no smaller than 11px except compact existing image captions.

## Design improvement direction
Refine the existing PoE2 archive with restrained gold and dark-stone surfaces. Reduce excessive top whitespace; make the search the focal control; group scope/mode/tag filters; make applied selection and counts clear. Keep result names Korean first with English directly below, real images as consistent thumbnails, full effects accessible by click, and source/version badges easy to scan. Keep all information accessible; do not crop full effects behind inaccessible fixed heights. Desktop may use a denser 3-column card grid; mobile stacks cards and scrolls navigation/filter chips without body overflow. Keep current navigation semantics and task flows.
