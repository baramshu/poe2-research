# Routes

- `/index.html` or `/`: report.html packaged as index.html. Active `#pane-summary` is the discovery home.
- Hash tabs: summary, classes, uniques, gems, mechanics, database, claims, creators, audit, glossary, sources. Keep all eleven.
- `/uniques.html`: filtered unique table with tabs uniques/coverage/sources.
- `/glossary.html`: bilingual glossary with source tab.
- Routing is native hash plus vanilla tab handlers in ui.js. There is no router configuration file; presentation.cjs owns the tab list.
- render.cjs builds from data.json; package-site.cjs creates site/; root HTML is staged only after UI checks. Never send generated full reports or the entire ledger as design context.
