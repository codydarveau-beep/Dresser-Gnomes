# Dresser Gnomes 0.4.4 — work in progress

Baseline: private 0.4.1 developer backup. The original backup is kept unchanged; this project is a separate working copy.

## Changes so far
- Corrected the Finishing Bonus upgrade: its percentage now increases the actual coins paid when selling finished pairs, including Sell All previews. Crafting a pair no longer pays an invisible bonus immediately. The bonus is +0.5% per level, up to +10%, applied on top of the normal pair sale value and active gnome income bonus.
- Pair creation now awards diamonds by rarity using a 1-to-7 scale: Common 1, Uncommon 2, Rare 3, Epic 4, Legendary 5, Mythical 6, Ultra Supreme 7.
- Updated the Global → Diamonds explanation to match the new reward scale.
- Reduced the fourth drawer unlock from 120,000 to 45,000 coins; the earlier drawer unlocks were also reduced slightly.
- Reduced the total cost of maxing the four diamond upgrades from approximately 19,452 to 7,014 diamonds, without changing their effects or level caps.
- Reworked the plane’s 7% clothing reward: it now duplicates a loose item the player already owns, making it immediately pairable. If there are no loose items, that reward becomes a coin gift. The Ultra Supreme flight reward remains unchanged.
- Orders now request one exact rarity and colour rather than accepting every non-Common rarity of that colour. Order size grows from two to three to four items across the 18 chapters. Existing palette-based orders remain valid until completed or skipped.
- The order cooldown now sends one in-game notification when the next order becomes available.
- Gnomedex entries are grouped by rarity, with per-rarity discovery counts; the reserve action label now reads “Use” instead of “Help”.
- Added a coin-funded Gnome Capacity upgrade: each level adds two reserve spaces, up to 30 resting gnomes. The capacity level persists through rebirth.
- Android version metadata advanced to versionCode 26 / versionName 0.4.4.

## Verification
- JavaScript syntax checks passed for all game scripts and test scripts.
- Existing pure-Node regression tests passed: discard, merge speed, orders, quality odds, reset safety, and thread designs.
- Focused unit checks passed for all seven diamond rewards, drawer pricing, revised diamond upgrade totals, and matching plane gifts.
- The order regression suite now also checks exact-tier matching and chapter-scaled order size.
- jsdom-based UI/regression tests remain unrun because the environment could not complete dependency installation. No Android APK/AAB build has been produced yet.

## Still pending
- Implement the clarified rebirth requirement after mapping the Mythical design catalogue; the current Mythical tier has no separate design patterns, so this needs a deliberate data-model decision.
- Address remaining playtest feedback: gnome departure window, gnome departure window, drag-to-rearrange, purple clothing, merged master control, duplicate garment artwork, rarity odds and remaining UI polish.
