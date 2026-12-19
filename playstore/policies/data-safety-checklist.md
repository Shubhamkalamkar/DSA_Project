# Google Play Console — Data Safety & Content Rating Guide

Use these exact declarations when completing **App content** in Google Play Console for `io.algovista.app`.

## 1. Data Safety Form

### Data Collection & Security
- **Does your app collect or share any of the required user data types?** `Yes`
- **Is all of the user data collected by your app encrypted in transit?** `Yes` (HTTPS / TLS via Firebase)
- **Do you provide a way for users to request that their data is deleted?** `Yes` (via support email link / privacy policy deletion instructions — consider adding an in-app Delete Account action before scale launch)

### Data Types Collected (Not Shared with Third-Party Advertisers)
1. **Personal info**
   - **Name** (`displayName`): *Collected*, *Optional/User-provided*, used for **App functionality, Personalization**.
   - **Email address**: *Collected*, *Required for account creation*, used for **App functionality, Account management**.
   - **User IDs** (`Firebase UID`): *Collected*, used for **App functionality, Account management, Security/Fraud prevention**.
2. **App activity**
   - **In-app course progress & bookmarks**: *Collected*, used for **App functionality, Personalization** (syncing completed lessons & saved bookmarks).
3. **App info and performance**
   - **Security/Integrity signals** (if Firebase App Check is enabled): *Collected*, used for **Fraud prevention, security, and compliance**.

- **Data shared with third parties?** `No` (Firebase acts solely as backend data processor; zero ad networks or data brokers).

## 2. Content Rating (IARC Questionnaire)
- **Category:** Reference, News, or Educational
- **Violence / Sexual Content / Profanity / Gambling / Controlled Substances:** `No` across all items.
- **User-to-User Interaction:** `No` (single-learner educational platform).
- **Expected Rating:** `Everyone` / `PEGI 3`.

## 3. Additional Play Console Declarations
- **Ads:** No, my app does not contain ads.
- **Government Apps:** No.
- **Financial Features:** No.
- **Health Features:** No.
- **App Access:** *All or some functionality is restricted* → Provide a test Student email + password so Google Play reviewers can sign in and review `/profile`, `/progress`, and `/bookmarks`.
