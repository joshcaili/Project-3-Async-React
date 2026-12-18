# Mangalist — Async React

Mangalist is a React app for tracking manga, with a list experience familiar to AniList and MyAnimeList. Browse popular manga using an unofficial MyAnimeList API, add titles to your list, or create custom entries for manga that aren't in the catalog. Search your list, update reading status, and keep your entries saved in your browser.

## Run locally

1. Check whether Node.js and npm are already installed. Open Terminal (macOS) or PowerShell (Windows) and run:

   ```sh
   node --version
   npm --version
   ```

   If both commands print version numbers and Node.js is **20.19.x** or **22.12 or newer**, skip to step 2. If either command is missing, or Node.js is older, install the current LTS version from [nodejs.org](https://nodejs.org/); npm is included. Close and reopen your terminal, then run the two version commands again.

2. Get the project using either method:

   **Option A — Clone with Git:** In a terminal, run these commands. This option requires Git to be installed.

   ```sh
   git clone https://github.com/joshcaili/Project-3-Async-React.git
   cd Project-3-Async-React
   ```

   **Option B — Download as a ZIP:** Open the [Project 3 GitHub page](https://github.com/joshcaili/Project-3-Async-React), select **Code → Download ZIP**, then unzip the downloaded file. In Terminal or PowerShell, change directory into the unzipped `Project-3-Async-React-main` folder. For example, if it is in Downloads:

   ```sh
   cd ~/Downloads/Project-3-Async-React-main
   ```

   In PowerShell, the equivalent is `cd "$HOME\Downloads\Project-3-Async-React-main"`.

   If you already have the project files, open a terminal in the project folder instead. In all cases, confirm you are in the right folder by running `ls` (macOS) or `dir` (Windows); `package.json` should be listed. The downloaded ZIP folder may have a slightly different name, so use its actual name in the `cd` command.

3. Install the project dependencies from that folder:

   ```sh
   npm ci
   ```

4. Start the local development server:

   ```sh
   npm run dev
   ```

5. Vite opens the app in your browser. If it does not, copy the **Local** URL from the terminal (usually `http://localhost:5173/`) into your browser. Keep the terminal running while using the app.
6. To stop the server, return to the terminal and press **Ctrl+C**.

The catalog requires an internet connection to reach Tenrai. No API key or environment file is needed. If the catalog fails to load, use **Retry** in the app. Your saved list can still be edited.

## Live site

[Mangalist — Project 3](https://joshcailiproj3.netlify.app)
