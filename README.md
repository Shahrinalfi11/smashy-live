# Smashy — Fast Food Restaurant Website

A colourful, responsive, two-page student project built with **HTML, CSS and JavaScript**.

## Pages
- `index.html` — home page / restaurant introduction
- `menu.html` — menu cards with sample BDT prices and a demo Add to Order interaction

## Folder structure
```text
smashy-restaurant/
├── index.html
├── menu.html
├── css/
│   └── style.css
├── js/
│   └── main.js
└── README.md
```

## Run the website
1. Download and extract the ZIP file.
2. Open the `smashy-restaurant` folder in VS Code.
3. Open `index.html` in a browser. (If you use the VS Code Live Server extension, right-click `index.html` and choose **Open with Live Server**.)
4. Click **Our Menu** to open the second page.

The photos are loaded from Unsplash, and the fonts are loaded from Google Fonts, so an internet connection is needed for those assets.

## Important project notes
- This is a **front-end only** website. It does not have a database, login, payment system, real cart, or order submission.
- The menu prices are sample prices in Bangladeshi taka (BDT). Change them to the prices your group/teacher wants.
- Replace the sample food photos with your own restaurant photos if you have them.
- Before publishing, check that every image URL still works and that you have permission to use the images.

## Suggested GitHub workflow
### 1. Create a repository
1. Sign in at https://github.com/.
2. Click **New repository**.
3. Name it `smashy-restaurant`.
4. Choose **Public** if your teacher needs to view it.
5. Select **Add a README file** only if you are creating the repository first and plan to copy the project files into it. If you upload this project's README too, GitHub may ask you to resolve a duplicate.

### 2. Add your project
**Easy browser method:** open the repository, choose **Add file → Upload files**, drag in the contents of this folder (not the ZIP file), write a commit message such as `Add Smashy restaurant website`, then click **Commit changes**.

**Git command method:** open a terminal inside this project folder and run:
```bash
git init
git add .
git commit -m "Create Smashy restaurant website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/smashy-restaurant.git
git push -u origin main
```
Replace `YOUR-USERNAME` with your GitHub username. If GitHub says the remote repository already contains a README or other commit, follow GitHub's suggested pull/reconciliation steps rather than forcing a push.

### 3. Publish with GitHub Pages
1. Open the repository on GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select branch `main` and folder `/(root)`.
5. Click **Save** and wait for the Pages link to appear.
6. Open the published link and test both Home and Our Menu.

## What to explain to your teacher
- HTML creates the structure and content.
- CSS controls colours, layout, spacing, typography and responsive design.
- JavaScript adds interactions: mobile navigation, current year and the demo Add to Order buttons.
- Git tracks changes; GitHub stores the remote repository and supports collaboration; GitHub Pages publishes the static website.

## Suggested team collaboration
1. One teammate creates the GitHub repository and adds the others as collaborators under **Settings → Collaborators**.
2. Each teammate clones the repository once:
   `git clone https://github.com/OWNER/smashy-restaurant.git`
3. Each person creates a separate branch:
   `git switch -c feature/menu-page`
4. After editing, run:
   `git add .`
   `git commit -m "Build menu page"`
   `git push -u origin feature/menu-page`
5. Open a Pull Request on GitHub. The team lead reviews it and merges it into `main`.
6. Before starting more work, update your local main branch:
```bash
git switch main
git pull origin main
git switch feature/menu-page
git merge main
```
Avoid having two people edit the same lines of the same file at the same time. Agree on file ownership first.
