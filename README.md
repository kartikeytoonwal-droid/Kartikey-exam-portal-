# Kartikey Exam Portal

A deployable starter for a public MCQ exam portal using React + Supabase.

## What is included
- Public student exam page (name + mobile, MCQs, submit)
- Admin email/password login
- Admin dashboard to create exams and questions
- Online submissions and result list
- Row Level Security (RLS) SQL policies

## Important setup
This source code is ready to configure, but it is not live until you create/connect your own Supabase and Vercel projects.

1. Create a Supabase project at https://supabase.com
2. In Supabase SQL Editor, run `supabase/schema.sql`.
3. In Supabase Authentication > Providers, enable Email. Create the admin user with the email you supplied. Set the password privately in Supabase; do not share it in chat.
4. In SQL Editor, run:
   `insert into public.profiles (id, role) select id, 'admin' from auth.users where email = 'kartikeytoonwal@gmail.com' on conflict (id) do update set role = 'admin';`
5. Copy the Project URL and anon/publishable key from Supabase Project Settings > API.
6. Copy `.env.example` to `.env` and fill in those two values.
7. Deploy this folder to a Vercel project (import the Git repository) and add the same environment variables in Vercel Project Settings > Environment Variables.

## Local run
```bash
npm install
npm run dev
```

## Notes
- Never put a Supabase service-role key in browser code.
- Admin access is enforced by Supabase Auth + RLS, not merely by hiding buttons.
- Students can read published exams and submit attempts; only admins can create/edit exams and read all submissions.
- This is a starter implementation. Add CAPTCHA/rate limiting and stronger identity verification before using it for high-stakes exams.
