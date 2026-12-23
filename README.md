# Ansh Visual Studio
1. Create a Supabase project. In the SQL editor, run `supabase/schema.sql`.
2. Auth > Users > Add user (your email + password). Copy its UUID, then run: `insert into admins values ('<uuid>');`
3. `cp .env.example .env.local`, fill in the URL and anon key (Settings > API). Never put the service-role key in this app.
4. `npm install && npm run dev`. Public site: `/`. Admin: `/admin`.
5. Deploy on Vercel with the same two env vars.
Security: the admin is gated by Supabase Auth plus Row Level Security (`is_admin()`), so the public anon key cannot write anything.
