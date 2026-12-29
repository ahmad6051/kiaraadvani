# A Little New Year Surprise — 2027 ❤️

A responsive, static romantic surprise site built with HTML, CSS and vanilla JavaScript. It works on GitHub Pages and needs no backend, build step, API key or paid service.

## 1. Project structure

```text
new-year-2027-surprise/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    └── README.txt
```

## 2. Customize before publishing

Open `script.js` and edit the `CONFIG` object at the top:

- `password`: replace `Jasmine2027` with your chosen password.
- `herName`: replace `[Her Name]` with her name.
- `letter`: personalize the message. The `[Her Name]` placeholder is replaced automatically.
- `maxAttempts`: defaults to 3.

The sample password is only a placeholder. Do not use a password you use anywhere else.

**Important privacy note:** this is a client-side decorative password gate. The password and message are delivered to the browser in `script.js` / `index.html`, so a technically curious visitor can inspect the source or browser files and bypass it. The three-attempt lock is also client-side and can be reset by reloading. It is suitable for a playful surprise, not confidential information. For genuine privacy, use a server-side password check (for example, a small PHP endpoint on a host that supports PHP, or a serverless function) and keep the password/hash on the server. GitHub Pages itself only hosts static files and cannot run PHP.

## 3. Add background music

1. Choose an MP3 you have permission to use.
2. Name it `romantic-music.mp3`.
3. Put it in the `assets/` folder.
4. The page already points to `assets/romantic-music.mp3`.
5. Music starts only after the visitor taps the music control, because browsers generally block autoplay with sound.

If you prefer another filename, update `musicFile` in `script.js` and the `<source>` path in `index.html` to match. Keep the file reasonably compressed for mobile data.

## 4. Run locally

Open `index.html` in a browser. For a more realistic local preview, use VS Code's Live Server extension. No `npm install` or build command is needed.

## 5. Publish on GitHub Pages

Create a new GitHub repository, for example `new-year-2027-surprise`. Then run these commands from the project folder (replace the URL with your repository URL):

```bash
git init
git add .
git commit -m "Create New Year 2027 surprise website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/new-year-2027-surprise.git
git push -u origin main
```

On GitHub:
1. Open the repository.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select branch **main** and folder **/ (root)** (the UI may describe this as `/root`).
5. Click **Save**.
6. Wait for the Pages deployment to finish. Refresh the Pages section if the link does not appear immediately.

Your public URL will normally be:

`https://YOUR-USERNAME.github.io/new-year-2027-surprise/`

Copy the exact URL shown in **Settings → Pages** and send it to her. If the repository is public, anyone with the URL can visit the site; the client-side password is not real access control.

## 6. Notes

- All project asset paths are relative.
- Google Fonts are optional enhancements; if unavailable, elegant system fallbacks are used.
- The jasmine blossoms, falling petals, hearts, sparkles and fireworks are generated with CSS/JavaScript; no flower image downloads are required.
- The page respects `prefers-reduced-motion` for visitors who request reduced motion.
- Check the site on a phone after deployment. GitHub Pages can take a few minutes to publish changes.
