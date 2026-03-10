# How to run the DrumKit project (simple guide)

## Easiest way: use the run script (no need to fix Terminal)

If you get **“npm: command not found”** in Terminal, use this method. You only need **one command**.

### Step 1: Open Terminal

Open **Terminal** (Spotlight → type “Terminal” → press Enter).

### Step 2: Copy, paste, and run this one line

Copy the **entire** line below, paste it into Terminal, and press **Enter**:

```bash
bash "/Users/camilomattos/Documents/Vibe Coding/Session 2/drummachine/run-dev.sh"
```

- The first time it runs, it may take a minute to install dependencies.
- When it’s ready, you’ll see something like: **Local: http://localhost:5173/**
- Open that address in your browser to see the DrumKit.

**Why this works:** The script loads the tool that provides `npm` (called nvm) inside itself, so it doesn’t depend on your Terminal settings.

---

## If you prefer using `npm` directly in Terminal

Your Mac has **Node** and **npm** installed via **nvm**, but your Terminal wasn’t loading it. We added the nvm setup to both `.bash_profile` and `.bashrc`.

1. Open **Terminal**.
2. Run (copy and paste, then Enter):

   ```bash
   source ~/.bashrc
   ```

3. Then run:

   ```bash
   cd "/Users/camilomattos/Documents/Vibe Coding/Session 2/drummachine"
   npm install && npm run dev
   ```

If you still get “npm: command not found”, use the **run script** method above instead.

---

## Next time you want to run the app

**Option A – with the script (always works):**

```bash
bash "/Users/camilomattos/Documents/Vibe Coding/Session 2/drummachine/run-dev.sh"
```

**Option B – with npm (only if `npm` works in your terminal):**

```bash
cd "/Users/camilomattos/Documents/Vibe Coding/Session 2/drummachine"
npm run dev
```

Then open **http://localhost:5173/** in your browser.

---

## If something doesn’t work

- **“npm: command not found”**  
  - Close Terminal completely and open a **new** window, then try again.  
  - Or run `source ~/.bash_profile` again and then the `cd` and `npm` commands.

- **“No such file or directory”** when you `cd`  
  - Make sure the path is in quotes: `cd "/Users/camilomattos/Documents/Vibe Coding/Session 2/drummachine"`  
  - Check that the folder exists in Finder at: Documents → Vibe Coding → Session 2 → drummachine.

- **Port already in use**  
  - Another app might be using the same port. Close other terminals or apps that might be running a dev server, or try closing and running `npm run dev` again.
