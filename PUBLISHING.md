# Publishing Granny's Revenge

A zip cannot be uploaded to a store. You upload this code to GitHub, GitHub builds the apps, and you send those builds to the stores from your own developer accounts.

## 0. Decide these first (hard to change later)

1. **App ID.** It is `com.grannysrevenge.game`. Each store needs an ID nobody else uses, and it can never change after the first upload. To use your own, replace it in `app/capacitor.config.json` (`appId`), `app/android/app/build.gradle` (`applicationId` only) and `app/ios/App/App.xcodeproj/project.pbxproj` (`PRODUCT_BUNDLE_IDENTIFIER`, twice).
2. **Name.** Search both stores for "Granny's Revenge". A well-known horror series is called "Granny", so keep your icon, text and screenshots clearly your own.
3. **Contact email.** The privacy policy shows `aryancode192@gmail.com` (the address in the game's credits). Change it in `docs/privacy-policy.md` if you want another.

## 1. Put the code on GitHub

The project has more files than GitHub's drag-and-drop page takes at once, so use GitHub Desktop:

1. Unzip the file.
2. In GitHub Desktop: *File > Add local repository*, pick the unzipped folder, accept "create a repository", commit, then *Publish repository*.

## 2. Put the privacy policy online

On GitHub: *Settings > Pages > Deploy from a branch > main > /docs*. The address becomes `https://YOURNAME.github.io/REPO/privacy-policy`. Open it once to check. Pages is free for public repositories; a public repository also shows your game code to everyone. If you keep it private, host the policy somewhere else.

## 3. Google Play

**Account:** <https://play.google.com/console> (one-time US$25). A *personal* account created after 13 November 2023 must run a closed test with at least 12 testers for 14 days in a row before it can publish to everyone ([Google's rule](https://support.google.com/googleplay/android-developer/answer/14151465)). Organisation accounts are exempt.

**Try the app on your phone first:** every push builds it. *Actions > Android > latest run > Artifacts*, download, and install the `.apk` on an Android phone.

**Make your upload key (once).** Easiest: open `app/android` in Android Studio, *Build > Generate Signed App Bundle*, *Create new*. Keep the key file and passwords in two safe places. Never commit them.

**Let GitHub sign the builds:** *Settings > Secrets and variables > Actions*, add:

| Secret | Value |
| --- | --- |
| `ANDROID_KEYSTORE_BASE64` | the key file as text (command below) |
| `ANDROID_KEYSTORE_PASSWORD` | the keystore password |
| `ANDROID_KEY_ALIAS` | the key alias |
| `ANDROID_KEY_PASSWORD` | the key password |

Windows PowerShell, copies the key file as text to the clipboard (change the path):

```powershell
[Convert]::ToBase64String([IO.File]::ReadAllBytes("C:\path\to\upload.jks")) | Set-Clipboard
```

Run *Actions > Android* again, download the artifact and upload the `.aab` in Play Console. Fill in the store listing from `store/listing.md` and the forms from `store/age-rating-and-forms.md`.

## 4. Apple App Store

**Account:** <https://developer.apple.com/programs/> (US$99 a year). Apple requires builds made with Xcode 26 or newer ([requirements](https://developer.apple.com/news/upcoming-requirements/)); the workflow uses a macOS 26 machine.

1. In App Store Connect, create the app with the app ID from step 0. (Register the ID first under *Certificates, Identifiers & Profiles > Identifiers*.)
2. *Users and Access > Integrations > App Store Connect API*: create a key with the **Admin** role. Download the `.p8` file (only possible once).
3. Add GitHub secrets: `ASC_KEY_ID`, `ASC_ISSUER_ID`, `ASC_KEY_P8` (the whole text of the `.p8` file), `APPLE_TEAM_ID` (on your developer account's Membership page).
4. *Actions > iOS > Run workflow*. The build appears in App Store Connect and TestFlight after processing.
5. Test it on a real iPhone and iPad with TestFlight, then add screenshots and submit.

Without the secrets the iOS workflow only checks that the app compiles. If the upload step fails, open `app/ios/App/App.xcodeproj` on a Mac and use *Product > Archive > Distribute App*.

## 5. Before pressing Submit

- [ ] Played on a real Android phone and a real iPhone, not only on a computer
- [ ] Sound works; with the iPhone's silent switch on you know what to expect
- [ ] Played one online match between two phones on different networks
- [ ] Background the app mid-game and come back: it is paused, sound returns
- [ ] Privacy policy address opens in a private browser window
- [ ] Screenshots taken with Blood switched off in Settings (store images must suit all ages)

## Updating later

Change the game, push, upload the new build. Build numbers go up on their own. Change the visible version in `app/android/app/build.gradle` (`versionName`) and in Xcode (`MARKETING_VERSION`).

Online play relies on free public servers (PeerJS, and Open Relay when a direct link fails). They can be slow or stop without notice; if players report failed matches, look there first.
