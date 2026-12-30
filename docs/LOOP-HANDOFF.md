# Pan loop handoff (2026-12-29, night)

## What the loop is

Joshua's `/loop` for Pan. It works down `roadmap.md` one major version at a time, toward v100. Each version lands on web, iOS and Mac together, gets tests and a live QA pass, is committed and pushed, and the web is deployed. Each major also goes to the App Store as soon as the version before it clears review: bump, build, upload, screenshots, submit, without asking.

## Where things stand

- 2.0.1 is live on iPhone and Mac. iOS 2.1.0 (Pan Pro) has been waiting for review since 2026-12-28, but that build has the old icon and says Conics under it. Build 202612292330 has the new icon and says Pan. It still has to be attached: pull 2.1.0 from review, swap the build, submit again. The one-submission-a-week gate is blocked, so that needs Joshua's yes. The Mac has no 2.1.0 yet.
- 3.0 is built and committed on all three surfaces: v3 functions, v4 lists and ranges, v5 slider bounds and a play button, and 85 one-tap patterns in 11 categories. The web is live. Native 3.0.0 waits for 2.0.0 to clear.
- The repo is nulljosh/pan, public, Apache 2.0, checked out at `~/Documents/Code/pan`. Labs no longer tracks it. CI was green on web tests, Swift checks and docs.
- The landing was rebuilt on 2026-12-29 around the new icon: type an equation and a ball rolls on it, the live app in a window, and a footer with sliders.
- The App Store privacy URL is curvely.jaybulb.com/privacy.html, which still serves.
- Name as of 2026-12-22: the store listing is Pan Graphing, with 2.0.1 live on iPhone and Mac. The exact name Pan was tried first and Apple refused it (issue #2). `ios/App/Info.plist` says Pan since 2026-12-29 (Apple rejected 2.0.1 once, under 2.3.8, because the store and device names did not match).
- Everything is Pan as of 2026-10-21: repo, folder, pan.jaybulb.com, landing, web app, native product name, font and icon bundle. Kept on purpose: bundle IDs, the Android package, the grapher Pages project, the curvely localStorage key, and the old curvely. and tangent. hosts. The App Store listing says Pan Graphing (see above).
- Roadmap ingested from Apple Notes on 2026-10-21: the store name (P1, settled as Pan Graphing, see above), an odd scroll where the equation sheet sits over the graph (P2), and a gap list against Desmos (P2).
- The roadmap runs to v100. v6 is the next open version.

## Next, in order

1. Ship 3.0 (v3 to v5 and the patterns) the moment 2.0.0 is approved: bump to 3.0.0, build, upload, screenshots, submit.
2. v6 saved graphs and share links. Web share links keep their state in the URL; native syncs through iCloud.
3. Fix the scroll bug where the equation sheet sits over the graph (P2, ingested 2026-10-21).
4. File the Desmos feature gaps in `roadmap.md` (P2, ingested 2026-10-21).
5. v7 onward in `roadmap.md` order, on all three platforms each time.
6. Send Mac 2.1.0, with the new icon.

## Restart prompt

```
/loop work on Pan toward v100, forever: pick the next roadmap version (roadmap.md v6 onward), build it on web+iOS+macOS, test, QA, commit, push, deploy web; ship every major semver to the App Store (bump, build, upload, shots, submit, never ask) as soon as the previous version clears review. Next in order: v6 saved graphs and share links; ship 3.0 (v3-v5 plus patterns) the moment 2.0 is approved.
```
