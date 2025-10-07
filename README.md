# Password Vault

This is a simple password vault web application built with Next.js (TypeScript), MongoDB, and client-side encryption.

## Features

- User authentication with email and password (NextAuth.js)
- Password generator with options (length, include numbers/letters/symbols, exclude look-alikes)
- Secure vault to save encrypted entries (title, username, password, URL, notes)
- Client-side encryption using AES (crypto-js)
- Copy to clipboard with auto-clear after 15 seconds
- Basic search/filter in the vault list
- Clean and minimal UI with Tailwind CSS

## Tech Stack

- Frontend: Next.js (app router, TypeScript, Tailwind CSS)
- Backend: Next.js API routes with NextAuth.js for authentication
- Database: MongoDB with Mongoose
- Encryption: AES encryption with crypto-js on client side

## Setup

1. Clone the repo
2. Install dependencies:

```bash
npm install
```

3. Create `.env.local` file with the following variables:

```
NEXTAUTH_SECRET=your-secret-key
NEXTAUTH_URL=http://localhost:3000
MONGODB_URI=mongodb://localhost:27017/password-vault
```

4. Run the development server:

```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Crypto

I used AES encryption from crypto-js for client-side encryption of sensitive vault data (username, password, notes). The encryption key is derived from the NEXTAUTH_SECRET environment variable, ensuring that data is encrypted before being sent to the server. This approach keeps the server from storing plaintext data, enhancing privacy and security. AES is chosen for its balance of security and performance in a web application context.
