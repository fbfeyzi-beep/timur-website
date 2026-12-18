# Security notes

- The GitHub repository should remain private.
- Never commit passwords, API secrets, service-role keys, access tokens or registrar credentials.
- Use Vercel Environment Variables for secrets.
- Use Supabase Row Level Security when the database is introduced.
- Use least-privilege service accounts and two-factor authentication on GoDaddy, GitHub, Vercel and Supabase.
- Keep automatic dependency/security updates enabled.
- Public website HTML/CSS/images can always be viewed or copied by visitors; security protects accounts, source repositories, credentials and write access rather than making public assets impossible to copy.

