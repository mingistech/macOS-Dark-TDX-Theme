# Releasing the macOS app

The existing Keychain profile `ReelPrompt` provides notarization credentials for Apple developer team `A8BNP8EEKC`. The Keychain holds the credential. Do not put passwords or API keys in the repository.

1. Archive the macOS scheme with the Developer ID Application certificate and hardened runtime enabled.
2. Create a ZIP of the signed app with `ditto -c -k --keepParent`.
3. Submit it with `xcrun notarytool submit <zip-path> --keychain-profile ReelPrompt --wait`.
4. After Apple accepts the submission, staple and validate the app with `xcrun stapler staple <app-path>` and `xcrun stapler validate <app-path>`.
5. Create a fresh ZIP containing the stapled app, then upload it to a GitHub release.

The profile is local to this Mac's Keychain. Other machines need their own notarization credentials.
