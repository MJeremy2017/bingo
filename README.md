# Bingo Card Website

A simple bingo card for social events. Guests scan a QR code to open their card, tap squares to enter names of people who match each prompt, and get a BINGO when they complete a line. Each person’s progress is stored only in their browser (localStorage).

## Run locally

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the dev server:
   ```bash
   npm run dev
   ```
   The app will be at `http://localhost:5173` (or the port Vite prints).

3. For production build and preview:
   ```bash
   npm run build
   npm run preview
   ```

## Public URL (e.g. for phones at the event)

To let guests open the site from their phones, expose your local server with a tunnel:

1. Start the app: `npm run dev`.
2. In another terminal, run [ngrok](https://ngrok.com/):
   ```bash
   ngrok http 5173
   ```
   (Use the port number Vite shows if it’s not 5173.)

3. Copy the HTTPS URL ngrok gives you (e.g. `https://abc123.ngrok.io`).
4. In the app, open **Show QR** (or go to `#host`). The page will show a QR code for the current URL. If you opened the app via the ngrok URL, that QR will point to the public URL; guests can scan it to open the same app on their devices. Each device keeps its own card in localStorage.
5. To stop local endpoint `kill $(lsof -t -i:5173)`.

## How to play

- Tap a square when you find someone who matches that prompt.
- Enter their name and tap **Done** (or press Enter).
- Get 5 in a row, column, or diagonal (including the Free Space) to BINGO.
- Use **Show QR** to display the page URL as a QR code for others to scan.
