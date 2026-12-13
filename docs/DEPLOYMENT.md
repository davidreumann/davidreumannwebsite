# Deployment Guide: GitHub Pages

This guide outlines the steps to deploy your Vite + React portfolio website to GitHub Pages.

## Prerequisites

1.  **GitHub Account**: You need a GitHub account.
2.  **Git Installed**: Ensure Git is installed on your machine.
3.  **Node.js Installed**: Ensure Node.js and npm are installed.

## Step 1: Prepare the Project

### 1. Install `gh-pages`

Open your terminal in the project root and install the `gh-pages` package as a development dependency:

```bash
npm install gh-pages --save-dev
```

### 2. Update `vite.config.ts`

You need to set the base path for your application so that assets load correctly on GitHub Pages.

Open `vite.config.ts` and add the `base` property.

**If you are deploying to `https://<USERNAME>.github.io/` (User Page):**
```typescript
export default defineConfig({
  base: '/',
  // ... rest of your config
})
```

**If you are deploying to `https://<USERNAME>.github.io/<REPO-NAME>/` (Project Page):**
```typescript
export default defineConfig({
  base: '/<REPO-NAME>/', // Replace <REPO-NAME> with your repository name
  // ... rest of your config
})
```

### 3. Update `package.json`

Open `package.json` and add the following:

**Add the `homepage` field:**

```json
"homepage": "https://<USERNAME>.github.io/<REPO-NAME>",
```
*(Replace `<USERNAME>` and `<REPO-NAME>` with your actual GitHub username and repository name)*

**Add `predeploy` and `deploy` scripts:**

In the `"scripts"` section, add:

```json
"scripts": {
  // ... existing scripts
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```

## Step 2: Push to GitHub

1.  **Initialize Git** (if not already done):
    ```bash
    git init
    ```

2.  **Add your files**:
    ```bash
    git add .
    ```

3.  **Commit your changes**:
    ```bash
    git commit -m "Initial commit"
    ```

4.  **Create a new repository on GitHub**:
    *   Go to GitHub and create a new repository.
    *   Do **not** initialize with a README, .gitignore, or license.

5.  **Link your local repository to GitHub**:
    ```bash
    git remote add origin https://github.com/<USERNAME>/<REPO-NAME>.git
    git branch -M main
    git push -u origin main
    ```

## Step 3: Deploy

Once your code is on GitHub, run the deploy script:

```bash
npm run deploy
```

This command will:
1.  Run `npm run build` to create a production build in the `dist` folder.
2.  Push the contents of the `dist` folder to a `gh-pages` branch on your GitHub repository.

## Step 4: Configure GitHub Pages

1.  Go to your repository on GitHub.
2.  Click on **Settings**.
3.  Scroll down to the **Pages** section (or click "Pages" in the left sidebar).
4.  Under **Source**, ensure "Deploy from a branch" is selected.
5.  Under **Branch**, ensure `gh-pages` is selected as the source branch (it should be automatically selected after running the deploy script).
6.  Click **Save** if necessary.

Your site should now be live at `https://<USERNAME>.github.io/<REPO-NAME>/`!

## Troubleshooting

*   **404 on Refresh**: GitHub Pages is a static host and doesn't support client-side routing (SPA) by default. If you refresh a page other than the home page, you might get a 404. To fix this, you can use a `404.html` hack or use `HashRouter` instead of `BrowserRouter` in your React app.
*   **Assets not loading**: Double-check your `base` path in `vite.config.ts` and ensure it matches your repository name exactly (with leading and trailing slashes).
