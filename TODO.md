# TODO

## Next patch

- Migration review w9 r1 minors (`_lots/migration-reviews/w9-gladys-calgary-transit-r1.md`): the README `npm test` line omits `--test-timeout=60000`.
- The bike-feature count in the min/max test uses the code under test.

Next patch: test the purge of a late bus past its first announced time (mutant time > nowSeconds, src/scenes/triggers.js); a bus seen again just after it left starts its remaining thresholds; retry once an event Gladys refuses; say in the docs that a restart forgets the thresholds already sent

Next patch: say in the French doc that count is empty for a removed stop (paragraph of gladys-ttc)

Next patch, optional: count as failed a read the last good feed stands in for (`getTripUpdates`, `STALE_FEED_MAX_MS`), so that "0 min" goes about 5 minutes after an empty or cut answer rather than 8. Not done: the read has to be flagged through `getTripUpdates`, `onPoll` and `pollDevice`, and cut answers alternating with errors would make the board flicker between 999 and the real waits

Next patch: say in the docs (EN, FR) that « next departures » gives empty numbers for an unknown or removed stop

## Decisions

- 2026-12-08 — Logo: permitted; https://www.calgarytransit.com/terms-and-conditions.html only forbids logos as part of a hyperlink to the site (not nominative use); logo https://www.calgarytransit.com/etc/clientlibs/transit/v3/transit/main/images/Calgary-Transit-Logo.svg (site header); holder The City of Calgary read in the terms.
