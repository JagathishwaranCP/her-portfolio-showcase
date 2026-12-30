# Her Portfolio Showcase

build a website with modern tech and make it static and professional and clean

## Development

You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Netlify deployment

`netlify.toml` configures the build command and publishes `dist`. On Netlify, Nitro builds a server function to render pages and handle the contact form. Local builds continue to produce a Node server in `.output/`.

Set `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` in Netlify's environment variables for the contact form. Netlify functions do not have persistent local storage, so the deployed site displays the default courses from `src/lib/site-content.ts`; saving courses through `/admin` requires a Node server with persistent storage.

## Resume

Set `resumeContent.url` in `src/lib/site-content.ts` to the Google Drive or Google Docs sharing link for the resume. Share the file with "Anyone with the link" as a viewer. The home page **Resume** button opens a preview with a download option.

## Contact form

Configure `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `VITE_SUPABASE_URL`, and `VITE_SUPABASE_PUBLISHABLE_KEY` in `.env`. Database migrations use `DATABASE_URL`.

Contact messages are stored in the `contact_submissions` table. Form notifications go to `kirubanagini@gmail.com`. To send those emails through Resend, set `RESEND_API_KEY` and `CONTACT_EMAIL_FROM` on the server. `CONTACT_EMAIL_TO` can override the destination address.

## Course administration

Open `/admin` on the local site and create an admin password on your first visit. You can then add, edit and delete courses, including their YouTube links and details.

Courses and the hashed admin password are stored in `.local-data/`. Set `COURSE_STORAGE_DIR` to use another persistent directory. When deploying, use a Node server with persistent storage and optionally set `ADMIN_PASSWORD` to define the admin password through the environment.
