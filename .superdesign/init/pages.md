# Page dependency candidates

## / — discovery home (mode=report)
Entry render.cjs → presentation.cjs → builder-view.cjs → discovery.cjs. Desktop home has brand/header, eleven horizontal tabs, compact guide, a headline/search area, tag/scope filters, category chips, two pagers, twelve result cards, recent information and a small updates panel. On mobile rows stack and tabs scroll horizontally.

```text
- research/poe2-1.0/render.cjs
  - research/poe2-1.0/data.json
  - research/poe2-1.0/source-scope.cjs
    - research/poe2-1.0/data.json (shared)
    - research/poe2-1.0/poe2-source-audit.json
  - research/poe2-1.0/catalog.cjs
  - research/poe2-1.0/database.cjs
  - research/poe2-1.0/presentation.cjs
    - research/poe2-1.0/reading-guide.cjs
    - research/poe2-1.0/builder-view.cjs
      - research/poe2-1.0/image-state.cjs
      - research/poe2-1.0/discovery.cjs
        - research/poe2-1.0/image-state.cjs (shared)
        - research/poe2-1.0/search-details.cjs
        - research/poe2-1.0/gem-keywords.cjs
        - research/poe2-1.0/discovery-engine.js
        - research/poe2-1.0/discovery-ui.js
        - research/poe2-1.0/search-result.js
      - research/poe2-1.0/builder-theme.css
      - research/poe2-1.0/builder-ui.js
      - research/poe2-1.0/ascendancy-tree.cjs
        - research/poe2-1.0/ascendancy-tree.js
    - research/poe2-1.0/builder-tables.cjs
    - research/poe2-1.0/ascendancy-view.cjs
      - research/poe2-1.0/ascendancy-tree.cjs (shared)
    - research/poe2-1.0/paging.js
    - research/poe2-1.0/ui.js
```

The ledger is a build input only; do not send its full contents. Pure search/event logic may be omitted from design payload. Other tab renderers are listed for preservation, not a request to redesign every tab.
