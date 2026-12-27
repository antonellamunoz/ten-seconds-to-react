# Ten Seconds to React

## Setup instructions

You’ll need Node.js and a SmartSpectra API key with available credits.

### Run the app on your Mac

1. Download the project from GitHub and open the `three-seconds-to-react` folder in VS Code.
2. Open the terminal in VS Code and run `npm install`.
3. Create a file called `.env.local` next to `package.json`. Add the line below and replace `your_own_key_here` with your own SmartSpectra API key.

   ```env
   VITE_SMARTSPECTRA_API_KEY=your_own_key_here
   ```

4. Run `npm run dev` and leave that terminal open.
5. Open a second terminal in the same project folder and run:

   ```bash
   env -u ELECTRON_RUN_AS_NODE npx electron electron-preview.cjs
   ```

### Set up the “cheese” command

I used macOS Voice Control to start the round when you say “cheese.” You only need to set up the command once.

1. Go to **System Settings → Accessibility → Voice Control** and turn it on.
2. Click **Commands…**, then click **+** to add a command.
3. In **When I say**, type `cheese`.
4. In **When using**, choose **Electron**. If Electron isn’t listed, launch the app first using the command above.
5. Under **Perform**, choose **Press Keyboard Shortcut**, hold **Command** and **Shift**, press **Y**, and click **Done**.

### Try it

In the Electron window, open the photo booth and click **Enable Camera**. Move into position until the app says **“Say cheese when you are ready!”** Then say **“cheese”** out loud. A prompt will appear, the ten-second countdown will start, and the app will take your photo when it reaches zero. You can try again or save the photo to your gallery.