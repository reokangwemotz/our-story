# Our Story — A Year With Ann

A vintage scrapbook-style anniversary memory book for Ann.

## Run locally
1. Install Node.js.
2. Run `npm install`.
3. Run `npm run dev`.
4. Open http://localhost:3000.

## Deploy with GitHub + Vercel
1. Create a new GitHub repository.
2. Upload the contents of this folder (the `app`, `public`, and config files) to the repository root.
3. Import the repository into Vercel. Framework preset: Next.js. Build command: `npm run build`.
4. Deploy.

All supplied photographs are included in `public/memories`. The page uses the original filenames as memory titles, and groups them using the five folders in the ZIP.

## Personalisation note
The letter and "things I love about you" cards are starter copy. Edit the `reasons` array and letter text in `app/page.tsx` to make those parts sound exactly like you.
