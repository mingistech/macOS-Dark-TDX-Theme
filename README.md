# macOS Dark TDX Theme

A Safari Web Extension that applies a macOS-inspired dark theme across the University of Michigan’s [TeamDynamix](https://teamdynamix.umich.edu/) (TDX) site.

It replaces the default purple accent styling with **Dodger Blue** (`#1E90FF`), soft gray labels, and darker panel controls so TDX feels closer to native macOS dark UI.

![TeamDynamix dashboard with the macOS Dark TDX Theme applied](docs/tdx-dark-theme-preview.png)

## Features

- One Dark palette for TDX Work Management / TDNext surfaces, grids, menus, and form controls
- Dodger Blue links, tabs, and primary actions instead of purple accents
- Soft gray headers, labels, and navigation icons
- Custom home and notification icons tuned for dark chrome
- Works across nested TDX iframes and re-applies styles as the page updates
- Detect light neutral surfaces, pale borders and dark text on unfamiliar layouts, including newly inserted content
- Reuse shared grid styles across search results and batch page changes without a repeating timer

## Supported sites

The theme runs on every HTTPS page at `teamdynamix.umich.edu`, including the homepage, TDClient, TDNext, Work Management, and future paths. Other hosts and subdomains are excluded.

## Requirements

- macOS with Safari
- Xcode (to build and run the host app / extension)
- Access to a matching TeamDynamix environment

## Install & enable

1. Clone the repo and open `macOS Dark TDX Theme.xcodeproj` in Xcode.
2. Select the **macOS (App)** scheme and run (**⌘R**).
3. When the host app launches, click **Quit and Open Safari Extensions Preferences…** (or open **Safari → Settings → Extensions**).
4. Enable **macOS Dark TDX Theme**.
5. Visit a supported TDX page — the theme injects automatically.

On first enable, Safari may ask you to allow the extension for `teamdynamix.umich.edu`. Grant access so the content script can run.

## Pause or resume

Click the extension’s toolbar icon and choose **Pause dark mode** to restore the site’s original appearance across all TeamDynamix tabs. Choose **Resume dark mode** to turn it back on. Safari saves the setting locally for future visits. Neither action reloads your pages.

## How it works

| Piece | Role |
| --- | --- |
| Host macOS / iOS app | Safari Web Extension container and onboarding UI |
| `Shared (Extension)/Resources/manifest.json` | Manifest V3 config, URL matches, content script registration |
| `content.js` | Injects page + feed CSS, observes DOM changes, and repaints leftover purple accents |
| `popup.html` / `background.js` | Extension popup and background entry points |

Theme colors used by the content script:

| Role | Hex |
| --- | --- |
| Accent / links | `#1E90FF` |
| Headers | `#99A2B1` |
| Labels | `#8D96A8` |
| Icons | `#889FC7` |
| Titles | `#A0A8B7` |
| Panel background | `#282C34` |
| Control background | `#2E333C` |
| Base text | `#ABB2BF` |
| Base border | `#545E6F` |
| Text selection | `#004DAA` / `#E8E6E3` |

## Project structure

```
macOS Dark TDX Theme/
├── Shared (App)/                 # Host app UI (WebKit onboarding)
├── Shared (Extension)/           # Extension code + resources
│   └── Resources/
│       ├── content.js            # Theme injection
│       ├── manifest.json
│       └── images/
├── macOS (App)/ / macOS (Extension)/
├── iOS (App)/ / iOS (Extension)/
└── docs/
    └── tdx-dark-theme-preview.png
```

## Notes

- This is a **client-side visual theme**, not an official TeamDynamix product or skin.
- TDX UI updates can break selectors; if something looks off after a TDX release, `content.js` is the place to adjust.
- Adapting to another institution’s TDX host means updating the `matches` list in `manifest.json` (and any hard-coded host checks in `content.js`).

## License

No license file is included in this repository yet. If you plan to redistribute, add an explicit license.


## Testing the adaptive theme

Run `swift Tests/AdaptiveTheme.swift` from the project root on macOS. The test loads a local WebKit fixture with unfamiliar markup and checks the initial colors, new content, and a row changing into a warning state. It needs no TDX login.

The automatic fallback handles common HTML colors. It leaves images, gradients, charts, badges and editable regions to the site or dedicated component rules. Check custom widgets in Safari when changing these rules.

On macOS 15.4 or later, run `swift Tests/ManifestRoutes.swift` to check URL coverage with WebKit’s extension matcher.
