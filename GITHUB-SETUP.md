# Connect this project to GitHub

Follow these steps to put your drummachine project on GitHub.

---

## 1. Create a new repository on GitHub

1. Go to **https://github.com/new** (or click **+** → **New repository** in the top right).
2. Fill in:
   - **Repository name:** `drummachine` (or any name you like).
   - **Description:** optional (e.g. "Drum kit app with key bindings").
   - **Public** or **Private:** your choice.
   - **Do not** check "Add a README", "Add .gitignore", or "Choose a license" — the project already has these locally.
3. Click **Create repository**.

---

## 2. Connect your local project to GitHub

After creating the repo, GitHub shows you commands. You can use these, or the ones below.

Open **Terminal**, go to your project folder, then run (replace `YOUR_USERNAME` with your GitHub username):

**If you named the repo `drummachine`:**

```bash
cd "/Users/camilomattos/Documents/Vibe Coding/Session 2/drummachine"
git remote add origin https://github.com/YOUR_USERNAME/drummachine.git
git branch -M main
git push -u origin main
```

**If you used a different repo name**, use that name instead of `drummachine` in the URL:

```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

---

## 3. When GitHub asks for login

- **HTTPS:** GitHub will ask for your username and either a **personal access token** (not your account password) or **GitHub CLI**.
- **SSH (optional):** If you use SSH keys, create the repo on GitHub as above, then use the SSH URL when adding the remote:

  ```bash
  git remote add origin git@github.com:YOUR_USERNAME/drummachine.git
  git branch -M main
  git push -u origin main
  ```

To create a personal access token: GitHub → **Settings** → **Developer settings** → **Personal access tokens** → **Tokens (classic)** → **Generate new token**. Give it `repo` scope.

---

## 4. After the first push

- Your code will be at `https://github.com/YOUR_USERNAME/drummachine`.
- For future changes:
  ```bash
  git add .
  git commit -m "Your message"
  git push
  ```
