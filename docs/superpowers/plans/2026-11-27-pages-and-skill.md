# Local Pages and skill implementation plan

**Goal** · Make the same dated catalog and decisions available through a local static site and a standalone agent skill.

**Spec** · [Design](../../../DISENO.md), second milestone.

1. Pin four Node.js contexts in one example file. Test known matches, fallbacks, mixed destinations and missing facts, plus the boundary, priority, and candidate cases from the other guides.
2. Implement the browser-safe decision and search module in `lib/`. Keep context evidence, catalog evidence, and official support visible. A range that straddles a condition stays unresolved for that alternative.
3. Build `dist/pages` and `dist/skill/modern-dev-guidance` from the exact same index and module. Use browser-relative paths and no package installs.
4. Compare the visible browser decisions and their backing payload to the skill CLI's exact JSON for the four contexts. Check keyboard use, narrow layout and navigation in the local site.
