# Dresser Gnomes 0.4.6 — work in progress

Baseline: 0.4.5. This revision is isolated on the `work/0.4.6-feature-batch` branch; `main` remains unchanged.

## Changes in this batch
- Replaced the two separate bulk-merge controls with one prominent **Merge All** control. It alternates between pairing loose items and promoting matching stored pairs until no legal merge remains or storage is full.
- Added drag-to-reorder within Loose Ends and Perfect Pairs / Finished Pieces.
- Added five distinct Mythical garment designs. Mythical items retain their design identity through saves, merges, imports, and orders.
- Rebirth now requires five copies of each Mythical design (25 copies total). A stored finished pair counts as two copies. Existing Ultra Supreme pairs are credited as their equivalent Mythical progression.
- Added purple as a fifth clothing colour, including generation, order requests, labels, and save validation.
- Reduced maximum drawer mastery Mythical odds from 75% to 65%, with the difference redistributed to Epic and Legendary.
- Added a five-second departure queue after the normal 15-second visitor offer. Departing visitors leave the drawer immediately, so production continues while the player has a short final chance to collect the item.
- Added repeat-to-close behaviour for Orders and Gnomedex; Rebirth already uses the same toggle behaviour as the other bottom sheets.
- Added distinct garment detailing for Sweats and Jeans.
- Added regression coverage and a GitHub Actions workflow that runs the JavaScript suite and builds an installable Android debug APK using a temporary test key.

## Verification status
The CI workflow has been added and its first run exposed an outdated expected refund value in the existing four-drawer migration test. That test has been corrected to match the current four-drawer migration code. The full test/build workflow must pass before an APK is treated as ready for device testing.

No production signing key or credentials are included in this branch. The CI APK is a debug-signed test build.
