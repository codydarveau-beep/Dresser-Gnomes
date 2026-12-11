# Dresser Gnomes 0.4.0

Install the test APK over the previous version. App ID, save key and test signature are retained.

- Loose garments after socks show a ragged half; finished garments show the whole item.
- Orders pay five times current pair sale value, plus any equipped order-income companion bonus.
- Rebirth has five saved deposit slots. Tap or drag Ultra Supreme pairs into them, or tap to return them when storage has room.
- Four drawers; the removed fifth drawer and purchased quality/speed levels are refunded once. Maximum storage is now 45 loose items / 20 finished pairs. Existing unlocked spaces are retained.
- Gnomes replaces Wardrobe and opens on an animated playground: swing, slide, tetherball, three active slots and compact reserve cards. Outfit/mannequin/room menu is removed from navigation.
- 405 gnomes, seven tiers. Per visitor: Common 69.89%, Uncommon 20%, Rare 7%, Epic 2%, Legendary 1%, Mythical 0.1%, Ultra Supreme 0.01% collectively. Five Ultra Supremes each have their own animation. Hat band/emblem, label and collection borders identify rarity. Black question-mark squares hide unencountered identities.
- Six visible visitor behaviours; accessories now attach to the outer gnome SVG, not the held garment. Cloth SVG clips have unique IDs and stars use vector paths. Pair-art sizing is explicit for orders and rebirth.
- Drawer faces advance through worn wood, polished wood, mahogany and futuristic metal with quality. Speed upgrades change handles from wood to brass, gold and glowing metal. Chapter wallpaper/floor palette changes on the actual game screen.
- Golden Stitches has 20 levels, +5% each, reaching +100%. Finishing Bonus has 20 levels, +0.5% finished-pair value each, reaching 10%; each new crafted pair pays at least one coin while this upgrade is active. Manual/bulk crafting both count. New upgrade costs start at 8 diamonds and grow 18% per level. Diamond upgrade descriptions are condensed.
- Queued gift items convert to their pair-sale coin value once, and the gift button/queue is removed. Plane finds go directly to inventory or coins when full. Plane art has a clear nose/propeller and trailing banner.
- Music progression accents default on unless explicitly disabled, are louder, and change on every chapter. Existing volume settings remain.
- Back-to-game controls on Orders and Gnomes.

## Advertising and release setup

The Android test build integrates Google Mobile Ads SDK 25.5.0 and UMP 4.0.0 using Google's official test app/unit IDs. Consent is checked before initializing/loading ads. Timed interstitials become eligible after three minutes of foreground play, wait for a quiet point outside menus/tutorials/captures/plane events, and skip/retry if no ad is available. Native showing pauses gameplay timers and audio, and expiry timers are shifted when it closes. The `remove_ads` permanent product is simulated at CA$4.99 in this testing build; the existing restore flow recognizes it. No ads load after ownership is verified.

Live release requires the owner's real `ADMOB_APP_ID` and `ADMOB_INTERSTITIAL_ID` Gradle properties, AdMob privacy messaging and `remove_ads` Play product configured at the desired localized price. Without a live interstitial ID the release build does not request ads. There is no fake advertising overlay. The game WebView remains asset-only; ads run natively.

Dependencies and official setup references:
- https://developers.google.com/admob/android/quick-start
- https://developers.google.com/admob/android/interstitial
- https://developers.google.com/admob/android/privacy

## Verification

Run `npm install` then each `tests/*.cjs` with Node. Full-DOM interaction tests cover deposits/returns, legacy migration, economy caps/rewards, discovery hiding, odds, park slots and ad scheduling/removal. Native lifecycle checks run on Android SDKs 36 and 37 with Robolectric. Full real-device animation/audio/ad rendering still needs phone testing; the cloud browser preview was unavailable.
