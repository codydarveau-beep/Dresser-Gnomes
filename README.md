# Dresser Gnomes 0.4.4 — development

Layout correction: the removed drawer frees vertical room for larger loose pieces. Loose slots are 32px high (24px on short screens), with 30px artwork, replacing the 21px/19px layout. Completed tray gives up height and caps pair art slightly smaller; four drawers share the reduced upper area rather than stretching into the removed drawer’s space. All 45 loose and 20 pair slots remain available.

0.4.3 balance and progression work: drawer unlock prices reduced; diamond upgrade curve lowered; plane clothing gifts now duplicate an owned loose item (or pay coins if none are available); orders request exact rarity and colour and scale parcel size with chapter progression; order-ready notification added; Gnomedex grouped by rarity; reserve capacity upgrade added. See RELEASE-0.4.3-WIP.md for verification limits and remaining work.

# Dresser Gnomes 0.4.0

See RELEASE-0.4.0.md for the complete update, migration notes, ad configuration and test scope.

# Dresser Gnomes 0.3.17

Brief wardrobe/quality/Ultra Supreme/rebirth introduction precedes practice. Global replaces Storage, defaults to Storage tab; Diamonds tab has chapter upgrades. New finished pairs award tier diamonds (1–6, Common zero), manual and bulk. Both unspent diamonds and diamond upgrades reset on rebirth. Coin upgrade 10×5% (8×1.4^level diamonds), pickup rarity 10×0.5% (12×1.45^level), order cooldown 6×30sec (20×1.55^level). Unlimited Thread adds 5% for a maximum 10% pickup promotion; cap Mythical. Orders wait five minutes after delivery, down to two at max upgrade, saved across reloads; purchase also reduces current wait by 30sec. First order immediate.

# Dresser Gnomes 0.3.16

Condensed all lesson copy, smaller professor header, compact controls/status and no internal scrolling or clipped max-height. Opening card centers within visible area above navigation instead of fitting under the entire dresser. Action cards measure natural height, use available space above/below the target, and switch to compact style when needed. Viewport/nav bounds keep cards on screen.

# Dresser Gnomes 0.3.15

Tutorial card now measures available space above/below the current action and fits within that space. Combine lesson highlights occupied pair slots first, then moves to the Combine button with a new instruction after matching selection. Sell lesson similarly follows selection/button. Filled loose slots use their occupied bounds. Layout updates immediately on render, scroll and resize.

# Dresser Gnomes 0.3.14

Professor tutorial now requires successful practice actions for collecting, selecting matching socks, merging, combining, selling, speed/quality/storage upgrades and completing an order. Next stays locked until the task succeeds. Unrelated controls are blocked. Practice uses a temporary sample workshop; autosave retains the original game with lesson position. Finishing/leaving restores original gameplay. Timers/bot pause in practice. Curved hat with brim, stitching, highlight and folded tip.

# Dresser Gnomes 0.3.13

Professor Bramble tutorial: green curls, oversized lab coat, eleven interactive tour windows, pulsing spotlights, Back/Next/Finish later and replay from Settings. Runs automatically on new games, resumes an active lesson, does not force itself onto existing saves. Uses real controls without modifying inventory or balances. Reduced-motion support.

# Dresser Gnomes 0.3.12

Fixed stale SPEED_MAX reference in drawer handle rendering that interrupted startup and every inventory render in 0.3.11. Restores selection, merges and Throw All labels/confirmation. Added complete-script DOM startup and interaction regression test. Same app ID/signing/save keys.

# Dresser Gnomes 0.3.11

Gnomachine pickup delay is now 1 second. Normal clothing has one design per colour/tier; legacy variants merge and render identically. Unlimited Thread now gives a 5% pickup promotion up to Mythical, leaving drawer odds and bobbin drops alone. Test price CA$3.99. Bundle removed from shop and purchase catalogue; old bundle entitlements remain restorable. Live Google Play price is configured separately in Play Console.

Each purchased speed upgrade subtracts exactly 0.1s from the actual timer, after speed multipliers. Removed fixed 95-level cap. Purchases require a full 0.1s improvement above the 0.5s timer minimum. Temporary bonuses can disable purchases sooner; upgrades remain when bonuses expire. Existing speed levels and prices preserved: 55 coins × 1.12^level × 1.05^drawer × chapter cost multiplier. Existing timers migrate once retaining completion fraction.

# Dresser Gnomes 0.3.10

Throw All always asks Are you sure?! and defaults to Keep Ultra Supremes. A second option includes Ultra Supremes. Preview shows the number discarded; confirmation affects only items present when the dialog opened. Cancel keeps inventory.

# Dresser Gnomes 0.3.9

Renamed the title and Android launcher label to Dresser Gnomes. Full Reset is now a small secondary button in a compact Settings section. All three warnings and typed confirmation remain. Same application ID, save keys and signing key for in-place updates.

# Dresser Dwarves 0.3.8

Settings now has Full Reset behind three sequential gnome-themed warnings and an exact GOODBYE GNOMES typed confirmation. Cancel/close aborts the flow. Reset clears active gameplay including rebirths, earned income boosts, coins, items, packed orders, drawers, upgrades, gnomes, wardrobe, discoveries, free jars and order history; returns to normal starter supplies. Paid entitlements, unspent purchased jars, audio/graphics preferences and external exported save files remain. No automatic recovery copy is made.

Pending purchases/captures block resetting. Fresh save is committed before transient gameplay cleanup; storage failures restore the previous live state. All game regression tests and Android 16/17 startup checks pass. Browser checked warning sequence, phrase lock and cancellation. No physical-device test.

# Dresser Dwarves 0.3.7

Quality transfers 5 percentage points per upgrade from the lowest rarity above its 5% floor. Each new rarity starts after the previous new rarity has reached 25%, through Mythical. Common retains 5% from upgrade 19 onward. At upgrade 35: 5% Common, Uncommon, Rare, Epic and Legendary; 75% Mythical. Quality cap is now 35 upgrades (36 displayed levels); excess purchased levels are refunded once using their original drawer/stage pricing.

Bobbin/Unlimited Thread promotes only the probability above each 5% floor, capped at Mythical. Exact base and active-buff odds appear in drawer quality info. Ultra Supremes remain merge-only from drawers. Existing speed and merge rules unchanged.

Every level tested with and without rarity buff against actual roll sampling. Node order/merge/speed checks and Android 16/17 startup tests pass. Physical device not tested. Same app ID/signing key/save keys.

# Dresser Dwarves 0.3.6

Orders now show pair inventory and a dimmed icon for each requested pair. Drag or tap matching inventory pairs to pack them. Packed pairs live on the order outside inventory and survive saves/reloads; tap to return when inventory has room. Delivery uses only packed pairs, rewards their actual rarities and prevents repeat delivery. Changing orders safely returns packed items, or asks for storage space first. Loose inventory can be viewed in a collapsible section; loose items and Ultra Supremes cannot be deposited. Existing orders gain empty packed slots automatically. Clothing still resets with rebirth.

Game logic, 393x780 browser dragging/persistence, and Android 16/17 startup checks pass. Not physically device-tested. App ID, signing key, and save keys unchanged.

# Dresser Dwarves 0.3.5

Common black/white pairs still produce random Uncommon colours. Uncommon through Legendary pairs now preserve colour when promoted; Mythical pairs still produce random Ultra Supreme designs, including existing duplicate protection. Manual and bulk merges share one promotion function.

Base production: 10 seconds minus 0.1 second per purchased speed level, capped at 0.5 seconds at level 95, before existing multipliers. Speed upgrade cost starts at 55 coins and grows by 12% per level; existing 5% per-drawer and rebirth factors remain. Quality, storage and unlock prices unchanged. Saved production timers rescale once, retaining progress and purchased level.

Node game checks and Android 16/17 native startup tests pass. No physical-device test. Package ID/signing key/save keys retained.

# Dresser Dwarves 0.3.4

Starting production reduced to 15 seconds. Existing active production timers preserve progress and migrate once. Upgrade costs, rarity odds and 15-second offer expiry unchanged. Same package/signing key for in-place updates. Game regression checks, timer migration checks and Android 16/17 startup tests pass.

# Dresser Dwarves 0.3.3

Starting production is 20 seconds. Existing in-progress timers rescale once, retaining their percentage complete. Removed floating toast notifications to avoid obstructing controls. Confirmation dialogs remain. App ID, signing key and saves preserved. Game regression checks and Android 16/17 startup tests pass.

# Dresser Dwarves 0.3.2

Renamed the game and Android launcher label. Fixed drawer visitors to peek over the upper rim at a stable size. Grouped quality and speed controls next to their labels. Preserves app ID, signing key, saves and the 0.3.1 native startup fix. Phone previews checked at 393x780 and 360x640. Android 16/17 native lifecycle tests pass; not physically device-tested.

# Drawer Gnomes 0.3.1 — Android startup crash fix

The 0.3.0 fullscreen change called Window.getInsetsController() before setContentView had created the window decor. Android PhoneWindow dereferenced a null mDecor, closing the app before the WebView/game loaded. A fresh install could not fix it.

The fullscreen request is now posted after setContentView. It retrieves the controller from an initialized, attached decor View, with null/attachment checks; window focus retries fullscreen when ready. No game content, balance, purchases or save format changed. All bundled game assets match 0.3.0 byte for byte.

Native regression test: Robolectric 4.17 on Android SDK36 (Android16) and SDK37 (Android17). Before the fix, both reproduced the NullPointerException in MainActivity.enableImmersive -> PhoneWindow.getInsetsController. After the fix, both pass cold startup, bundled WebView URL loading, focus loss/regain and pause/resume. These are Android framework tests on the development host, not a physical Samsung S25 Ultra test.

Debug APK and release AAB build; APK signature verified separately. VersionCode5, version0.3.1, same application ID and test signing key. Install over the existing app if still present. Shop remains simulated in the testing APK; no real charges. Real consumable jar packs are still disabled in release code pending production ledger setup.

Developer backup: private Android source, native startup regression test, before/after test reports, release AAB and signing key backup. Keep it private; share the test APK instead. Run the native regression with `gradlew testDebugUnitTest --tests ca.cody.drawergnomes.StartupTest`. Build with SDK36, Gradle8.13, JDK21. Test-only dependencies are not included in the game APK.

# Drawer Gnomes 0.3.0 — friend testing

Install Drawer_Gnomes_0.3.0_Test.apk over the previous test version to keep local progress. It has the same package and signing key, versionCode 4. Export a save first if you want an extra backup. Do not uninstall the old app to update it.

## This update

- Fixed geometry for 30 loose spaces and 15 finished spaces. Locked stitched spaces reserve their position. Storage upgrades unlock one space without resizing the playfield.
- Five visible drawers; new games start with one drawer, 100 coins, two black and two white socks. Base production is 30 seconds. Existing purchased Trained Gnomes still halves this time.
- Fixed progress strip below the handle's movement zone; compact Dresser upgrade cards.
- Bottom patches: Dresser, Storage, Orders, Wardrobe, Rebirth, Shop. Settings gear at the top. Ultra Supreme collection moved to Rebirth. Playground and Gnomedex are prominent in Wardrobe.
- Strict same-colour and relevant-pattern matching for BOTH selected and bulk pair merges. Ultra Supreme matching uses its design. Merge All remains manual and prioritizes higher values.
- Only finished pairs/pieces can be sold or delivered as orders. Loose items can be thrown away; throwing away Ultra Supremes requires confirmation. Sell All defaults to keeping Ultra Supremes and previews payout. New arrivals after opening a sale prompt are excluded.
- Clothing offers last 15 seconds; bobbin offers remain five seconds. Collect by tap, swipe, or the stitched Collect button. Collect All prioritizes rarity and never replaces existing inventory.
- Gnomachine is a separate CA$2.99 permanent product, outside the old bundle. Animated robot plus toggle replaces Collect. Clothing is automatically collected only after a two-second peek. It never automatically merges, captures visitors, claims planes, or takes bobbins.
- Forty quality upgrades smoothly shift adjacent rarity odds by ten percentage points per level: level 1 is 100% common; 11 uncommon; 21 rare; 31 epic; 41 legendary. Mythical and Ultra Supreme remain craftable above that. Thread/bobbin boosts shift rolls up one tier, capped mythical.
- Drawer fronts improve with quality, handles with speed, and materials change across clothing chapters.
- Strong rarity frames; mythical sparkles; animated Ultra Supreme motifs. Cats pink, eggs pale yellow, flames blue, jazz white, moustaches light green. Briefs, boxer briefs and boxers have distinct silhouettes and seam details. The unexplained finished-piece star is removed.
- Bundled offline Balsamiq Sans and Chewy fonts, and compact K/M/B/T coin notation. Existing cozy music synthesis/arrangement is unchanged.
- Immersive Android mode hides system bars; edge swipes reveal them temporarily. Cutouts remain protected.

## Economy used for this test build

Common through Ultra Supreme base single values are 8, 40, 180, 900, 4500, 22500, 120000; only pairs/pieces sell, for double these values. Companion and Super Rebirth bonuses apply on top. First quality upgrade costs 45, first speed upgrade 55. Quality prices multiply by 1.29 per level, speed by 1.65; later drawer upgrade prices multiply by 1.05 per drawer index. Drawer unlock prices: 350, 7500, 120000, 1800000 before chapter cost scaling. Base production improves by 10% per speed level to a 3-second base minimum; Trained Gnomes can halve this.

Loose slot prices are 40 × 1.48^(slots already bought beyond five); slot 30 costs about 487.91K. Pair-slot prices are 120 × 2.8^(slots already bought beyond five); slot 15 costs about 1.27M. Chapter cost multiplier remains 1.1^chapter. Orders consume two finished pairs of the requested colour, paying about 1.6× their sale value plus a small flat reward. These are initial balance settings, not a claim of completed long-session balance testing.

## Gnomes, jars and planes

Three active helpers plus ten reserves. Buffs are +1% to +6% per helper according to rarity, affecting pair income, production or order payouts. Helpers, jars and discoveries survive rebirth. Five same-rarity captured gnomes combine into one uniformly random higher-rarity identity; the Playground shows available identity counts/odds. Capture consumes one jar and guarantees the selected visible visitor. Reserve must have room. Jars: one for 1M chapter-scaled coins, five per rebirth, a 1% plane reward, or simulated packs of five at CA$0.99.

Visitor rarity probabilities depend only on Super Rebirth count. At count zero: 88% common, 10% uncommon, 2% rare. Higher Super Rebirth counts unlock progressively rarer visitors. Chapters and delivered-order records expand the eligible named roster without changing rarity probabilities. Old Gnomedex discoveries are preserved. Visitors have varied eyes/gazes/noses, accessories, hats and entrance/idle/retreat motion.

A goggle-wearing aviator crosses in five seconds at a random 3–5-minute interval while the game screen is visible. Rewards: coins 90%, undiscovered current-chapter mythical design 7%, undiscovered Ultra Supreme design 2%, jar 1%. If all eligible designs have been discovered, that item reward becomes an equivalent coin reward. Item gifts received with full loose storage wait in the gift tray; they do not overflow storage.

## Purchases and production limitations

THIS APK HAS A TEST SHOP. Purchases are simulated and charge no money. Existing test upgrade entitlements are preserved. Test paid-jar balances are stored separately in private native preferences; they are not exportable in gameplay JSON. Release code supports permanent product verification, but needs your Play public key, active store products, test-track purchase checks and store setup. Real-money jar packs are disabled in release mode until a durable consumable purchase ledger/back-end is implemented and tested. Do not publish the AAB commercially as-is.

The existing CA$6.49 bundle still covers only Unlimited Thread (CA$4.99) and Trained Gnomes (CA$2.99). Gnomachine is separate. No later bundle credit.

## Migration and verification

Old saves retain coins/items/storage/gnomes/purchases. Quality upgrades map onto the new ladder. Drawers beyond five and their recorded level-derived investment are refunded at the current chapter multiplier. The new starter pack applies to fresh games/chapters, not as a forced reset of existing progress.

Checks passed: JavaScript syntax; all 41 quality probability rows; strict selected/bulk matching; one-slot costs; rarity-priority collect; robot two-second delay; 15-second expiry; gnome capture/fusion; unique simultaneous visitors; rebirth persistence; old-save drawer refunds; coin formatting; keep-Ultra-Supremes sale protection, late-arrival exclusion and double-sale protection. Browser checked at 393×780 starter and 360×640 maximum storage, including measured bar/handle separation and slot/instruction separation, targeted capture, Playground and robot collection. Android debug APK and release AAB compile; APK signature verified separately. No physical-device test or full 18-chapter playthrough was performed. Music synthesis is byte-for-byte unchanged.

## Developer backup

The backup includes Android source, Gradle wrapper, offline assets/fonts/licenses, native billing code, the release AAB, tests, and the PRIVATE TEST SIGNING KEY/password files. Keep it private; share only the test APK with friends. Build with SDK36, compatible JDK21, Gradle8.13 / Android plugin8.13.2. Android min26 / target36. Android Studio or ANDROID_HOME supplies the SDK location. Commands: gradlew assembleDebug and gradlew bundleRelease. The iPhone native project has not been rebuilt for this Android-focused delivery.
