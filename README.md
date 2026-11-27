# CyberSOC Hub

A study hub for cybersecurity students preparing for **SOC analyst** roles.

- **49 topics** in 8 subjects: Security Foundations, Networking for Security, Windows/Linux & Logs, Attacks & Adversaries, SOC Operations & SIEM, Incident Response & Forensics, Vulnerability/Cloud & GRC, Career Launchpad
- **1,470 built-in practice questions**: 3 sets × 10 questions per topic (Foundations, Understanding, Application)
- **20 hands-on projects** with tick-able steps, deliverables and resume bullets
- **★ Stars**: star any topic (☆ beside its title) or any test question; use **Starred** in the side menu's filter to revisit them, and retry starred questions on the Starred page
- **🔊 Listen**: read notes aloud with your device's built-in voice (play/pause, skip paragraph, speed, auto-continue to the next topic), handy for commutes
- **Flip cards**: 392 key terms (8 per topic). Tap to flip, swipe right for "knew it", left for "didn't". Missed cards go into a "Still learning" deck. Keyboard: Space flips, → / ← answer
- Notes with diagrams, highlights and personal notes, an optional AI tutor, Word/PDF/Excel export
- Optional **Firebase** sign-in to sync progress across devices

## Files

| File | Purpose |
|---|---|
| `index.html` | The whole app (single file) |
| `config.js` | Firebase settings (`null` = no cloud sync) |
| `firestore.rules` / `firestore-rules.txt` | Firestore security rules (same content) |
| `firebase.json` | Lets the Firebase CLI deploy the rules |
| `.nojekyll` | Tells GitHub Pages to serve files as-is |
| `.github/workflows/pages.yml` | Optional automatic deployment to GitHub Pages |

## 1. Deploy to GitHub Pages

1. Create a new repository on GitHub (for example `cybersoc-hub`).
2. Upload **all files in this folder**, including the hidden `.nojekyll` and `.github` folder.
3. Go to **Settings → Pages** and choose one option:
   - **Source: GitHub Actions** — the included workflow deploys on every push to `main`, or
   - **Source: Deploy from a branch** — branch `main`, folder `/ (root)`.
4. After a minute the site is live at `https://<your-username>.github.io/<repo-name>/`.

Without Firebase, the app works fully and saves progress in your browser.

## 2. Set up Firebase sync (optional)

1. Open <https://console.firebase.google.com> → **Add project** (Google Analytics is not needed).
2. **Project settings → General → Your apps → Web (`</>`)** → register an app → copy the `firebaseConfig` object.
3. Paste the values into `config.js` (replace `window.FIREBASE_CONFIG = null;`) and commit.
4. **Build → Authentication → Get started → Sign-in method → Google → Enable**, and choose a support email.
5. **Authentication → Settings → Authorized domains → Add domain**: `<your-username>.github.io`
6. **Build → Firestore Database → Create database** (production mode, choose a region such as `asia-south1` for India).
7. **Firestore → Rules**: paste the contents of `firestore.rules` → **Publish**.
8. Reload your site and click **Sign in** in the top bar.

### Where data is stored

```
users/{uid}/cyber_sets/{setId}         AI-generated or edited question sets
users/{uid}/cyber_attempts/{id}        test results
users/{uid}/cyber_notes/{topicId}      highlights, notes, edited notes
users/{uid}/cyber_projects/state       project step progress and notes
users/{uid}/cyber_custom/...           imported Word topics
users/{uid}/cyber_study/stars          starred topics and questions
users/{uid}/cyber_study/cards          flip-card progress
```

These paths and the browser storage keys (`cy-*`) are separate from the older Study Hub, so both can run on the same `github.io` domain without mixing progress.

### Deploying rules with the Firebase CLI (alternative to step 7)

```bash
npm install -g firebase-tools
firebase login
firebase use --add            # pick your project
firebase deploy --only firestore:rules
```

## 3. Testing locally

Open `index.html` directly to browse, or run a local server, which Google sign-in needs:

```bash
python3 -m http.server 8080
# then open http://localhost:8080
```

`localhost` is an authorized domain in Firebase by default.

## AI tutor (optional)

Use **✦ Ask AI → Settings** to add a free Gemini or Groq API key. Keys are stored only in your browser and are never committed to the repo.

## Notes on Listen

Listen uses the browser's built-in speech (Web Speech API), so it needs no account or internet voice service. Voice quality depends on the device. Most phones stop speaking when the screen locks or the browser goes to the background, so keep the screen on while listening. An Indian English voice is used when the device has one.
