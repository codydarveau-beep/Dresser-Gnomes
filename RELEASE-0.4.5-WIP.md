# Dresser Gnomes 0.4.5 — work in progress

Baseline: the private 0.4.4 developer working copy. The original 0.4.1 backup remains unchanged.

## Changes
- Fixed the held-clothing animation that made the item swing back and forth independently of the gnome's hand. The previous general sock-wiggle and the special behaviour-5 sock-wave are both disabled for carried clothing. Gnome body/personality animations remain active, so visitors can still peek, sway, hop, bow, or float while keeping the item anchored in their grip.
- Advanced Android metadata to versionCode 27 / versionName 0.4.5.

## Verification
- JavaScript syntax checks and available pure-Node regression tests are run for this revision.
- Browser/jsdom tests and Android packaging are not claimed unless separately verified in this environment.
