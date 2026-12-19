# AlgoVista — Google Play Store Submission Pack

Everything required to publish **AlgoVista** (`io.algovista.app`) to Google Play Console is organized inside `playstore/`.

## Folder Structure

```text
playstore/
├── README.md
├── BUILD_RELEASE_AAB.md
├── graphics/
│   ├── app-icon-512x512.png               # High-res opaque app icon (512x512)
│   └── feature-graphic-1024x500.png       # Store banner (1024x500)
├── screenshots/
│   ├── phone/                             # 1080x1920 portrait showcase slides (4)
│   ├── tablet-7inch/                      # 1200x1920 tablet slides (2)
│   └── tablet-10inch/                     # 1920x1200 landscape tablet slides (2)
├── listing/
│   ├── store-listing.md                   # Title, Short & Full descriptions, Category, Tags
│   └── whats-new-v1.0.0.txt               # Release notes (<= 500 chars)
└── policies/
    ├── privacy-policy.md                  # Ready-to-host Privacy Policy for Play Console URL
    └── data-safety-checklist.md           # Exact Data Safety & Content Rating form answers
```

## Pre-Upload Checklist

1. **Generate Release Keystore & Build Signed AAB:** Follow [BUILD_RELEASE_AAB.md](./BUILD_RELEASE_AAB.md).
2. **Host Privacy Policy URL:** Publish `policies/privacy-policy.md` on your website/Netlify (e.g. `/privacy`) and paste its public HTTPS link in Google Play Console → *App content → Privacy policy*.
3. **Upload Store Graphics:**
   - App Icon: `graphics/app-icon-512x512.png`
   - Feature Graphic: `graphics/feature-graphic-1024x500.png`
   - Phone Screenshots: all PNGs in `screenshots/phone/`
   - Tablet Screenshots: PNGs in `screenshots/tablet-7inch/` and `screenshots/tablet-10inch/`
4. **Paste Store Copy:** Copy Title, Short Description, and Full Description from `listing/store-listing.md`.
5. **Complete App Content Declarations:** Fill *Data safety* (`policies/data-safety-checklist.md`), *Content rating (IARC)* (`Everyone` / `3+`), *Ads* (`No ads`), and *App access* (provide test demo credentials if Admin/Student login is gated).
