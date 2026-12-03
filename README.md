# takii mobile app

React Native (Expo) app for **takii**, the AI music app. One codebase for iOS and Android, built from the *Takii Mobile UI/UX* design canvas (Studio screens: Listen · Create · Refine).

All data is dummy data (`src/data/index.ts`), and playback is simulated with a timer. Nothing calls the backend yet.

## Run it

```bash
npm install
npx expo start          # press i for the iOS simulator, a for Android, or scan the QR code with Expo Go
```

Other scripts:

```bash
npm run typecheck       # tsc --noEmit
npm run export:web      # static web build (handy for quick previews)
```

To build store binaries, use EAS: `npx eas-cli@latest build -p ios` / `-p android`.

## Stack

- Expo SDK 58, React Native 0.88, React 19, TypeScript
- Expo Router (file-based routes in `src/app`)
- react-native-svg for icons, covers and the logo
- react-native-gesture-handler for swipe-to-reveal track rows
- Fonts: Inter Bold, Jost, JetBrains Mono (`@expo-google-fonts/*`)

## Screens

| Route | Screen (design artboard) |
|---|---|
| `/` | Listen: For you, Trending, New versions, Following. Mood chips, swipe a row left (Playlist, Play next, Remove with Undo), and a now-playing card that tucks into a mini player when you scroll |
| `/create` | Create: brief and agent chain (Songwriter, Composer, Vocalist) with simulated progress, Stop/Resume, Add an agent |
| `/refine` | Refine: clip editor with stems, range selection, playhead, actions, "Describe a change", draft ready |
| `/player` | Player: cover ⇄ lyrics pager, like, about, agent chips, seek bar, controls, action capsule |
| `/lyrics` | Full-screen lyrics with the current line lit |
| `/search` | Search: songs (swipe for options), creators with Follow, tags |
| `/songwriter` | Songwriter output: tap a line to rewrite, send to Composer |
| `/compare` | Compare A/B and keep or discard the draft |
| `/profile` | You & settings (flow 06) |
| `/welcome` | Sign up & onboarding (flow 02): social / email, code, pick your sound |
| `/sheets/*` | Bottom sheets: comments, versions, playlists, add-to-playlist, more (···), about, agent setup, add instrument |

Sheets are routes with `presentation: 'transparentModal'`, so the Android back button closes the sheet first, as the design asks. Drag the grab handle down to dismiss.

## Project layout

```
src/
  app/              routes (Expo Router)
    (modes)/        Listen · Create · Refine, with the mode switch as the tab bar
    sheets/         bottom sheets
  components/       Icon, Cover, Logo, Sheet, TrackRow, SeekBar, Waveform, Toast, UI primitives
  data/             dummy data, shaped like the planned API responses
  state/AppState    now playing, queue, likes, playlists, toast
  theme/            design tokens (colours, fonts, spacing, radius)
```

## Design tokens

| Token | Value | Use |
|---|---|---|
| Ink | `#111111` | Ground |
| Graphite | `#1C1C1C` | Cards, sheets |
| Graphite 2 | `#222222` | Raised: mini player, inputs |
| Line | `#2A2A2A` | Borders, empty bars |
| Paper | `#F5F5F2` | Primary text |
| Smoke | `#A3A39C` | Secondary text |
| Signal lime | `#D4FF3A` | Play, active, key moments |
| Moss | `#7FA300` | Lime on Paper only |

Spacing follows Fibonacci steps (4, 8, 13, 16, 21, 34). Screen gutter 16, player gutter 24, tap targets at least 44 × 44. Dark theme only at launch.

## Next steps toward the real backend

- Replace `src/data` with API clients for auth-service, feed-service, interaction-service and stream-service.
- Swap the simulated clock in `AppState` for `expo-audio` playing the CloudFront signed URLs (AAC 128 kbps .m4a).
- Offline downloads (flow 08): encrypted local files plus the play-event sync on reconnect.
- Replace the geometric `Cover` placeholders with `cover.webp` / `thumb.webp` from the API.
