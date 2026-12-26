# The Thursday Game

A poker story for phones. You inherit a vanished uncle's back-room Texas Hold'em game and climb six rooms, from a laundromat to the top floor. The original tournament is still here as Quick game.

Every screen is composed for a 9:16 portrait frame (a 360 x 640 artboard where `1rem` is 10 units). Taller phones get more room above the table; wider screens get a 9:16 frame.

## Work on it

```
npm install
npm run dev      # play while editing
npm test         # rules, money, reactions, bios
npm run sim      # how each room treats a decent player
npm run build    # writes dist/ and copies it to the repo root, which GitHub Pages serves
```

Edit files in `src/`, never in `assets/` or the root `index.html`: those are build output.

| Where | What |
| --- | --- |
| `src/engine/recovered.js` | Rules, hand evaluation, bot brains and Quick game. Recovered from the last compiled build, because the original source was not in this repo, so names are short. Additions are marked `story:`. |
| `src/engine/index.js` | The engine's public names |
| `src/story/venues.js` | The six rooms: buy-ins, blinds, difficulty, what earns the next invitation |
| `src/story/people.js` | Picks each room's regulars from the engine's own name, job, town and backstory lists |
| `src/story/voices.js`, `reactions.js` | What people say, and what makes them react |
| `src/story/looks.js`, `portrait.js` | What people look like, from their job and name; 17 expressions |
| `src/story/income.js`, `jobs.js`, `letters.js` | The mail, the odd jobs, the uncle's notes |

Bio cards show job, town and backstory only. The generator's full bio ends with a line about how the person plays; that line is left out, and a test keeps it out.

## Put it in the app stores

The game runs offline and has no server, ads or purchases. [Capacitor](https://capacitorjs.com) wraps the same build as a native app. It needs Node 24; iOS also needs a Mac with Xcode.

1. Change `appId` in `capacitor.config.json` from the placeholder to your own. It can't change after release.
2. `npx cap add ios` and `npx cap add android`, once. Commit both folders.
3. `npm run app` after each change, then `npx cap open ios` or `npx cap open android`.
4. Lock both projects to portrait in Xcode and `AndroidManifest.xml`.

Ratings to plan for: Apple rates frequent simulated gambling 18+, rates any simulated gambling in a game R 18+ in Australia, and asks for a rating number in Korea ([Apple's table](https://developer.apple.com/help/app-store-connect/reference/age-ratings)). Google Play's gambling policy has not been checked yet: read it before submitting.
