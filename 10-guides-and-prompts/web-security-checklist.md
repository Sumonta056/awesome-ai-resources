# 20-Point Web App Security Checklist

## 1. Injection and input

- **SQL injection**: use parameterized queries or an ORM (object-relational mapper). Never join user input into a SQL string.
- **XSS (cross-site scripting)**: escape all output. Do not put raw user input in HTML. Add a CSP (Content Security Policy) header.
- **CSRF (cross-site request forgery)**: add CSRF tokens to forms, and also set `SameSite` cookies.
- **File uploads**: check file type, size and name on the server. Store files outside the web root.
- **SSRF (server-side request forgery)**: when the server fetches a URL from a user, allow only known hosts. Block internal IP addresses, and check redirects too.

## 2. Auth and access

- **BOLA (broken object level authorization)**: on each request, check that the user owns the object. Do not trust an ID from the client.
- **Rate limiting**: limit requests on login, sign-up, password reset and public APIs.
- **Password hashing**: use bcrypt, scrypt or Argon2. Never store plain or MD5/SHA-1 passwords.
- **MFA (multi-factor authentication)**: offer MFA, and make it required for admin accounts.
- **Server-side permissions**: check roles and permissions on the server. Do not trust hidden buttons in the UI.
- **RLS (row level security)**: turn on RLS for each table in databases such as Supabase or Postgres, and write a policy for each table.

## 3. Secrets and tokens

- **JWT (JSON Web Token) secrets**: use a long random secret. Keep it in environment variables. Set a short expiry.
- **API keys on the server**: never put private API keys in frontend code or in the Git repo.
- **Tokens out of local storage**: keep session tokens in `HttpOnly`, `Secure` cookies, not in `localStorage`.
- **Default credentials**: change all default passwords for databases, admin panels and services.

## 4. Config and hygiene

- **CORS (cross-origin resource sharing)**: allow only your own domains. Do not use `*` with credentials.
- **Webhook signatures**: check the signature on each incoming webhook (for example Stripe or GitHub).
- **Source maps**: do not serve `.map` files in production.
- **Logs**: keep passwords, tokens and personal data out of logs.
- **Dependencies**: run `npm audit` (or the tool for your language) and update packages that have known problems.

[Back to guides](README.md)
