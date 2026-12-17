# Syed Faiq Ali — Full Stack Developer Portfolio

A dark, responsive full-stack portfolio starter inspired by the supplied visual concept. It includes a React/Vite client, Express/MongoDB API, contact form, public project/testimonial/blog endpoints, and a protected admin area.

## 1. Requirements
- Node.js 20+
- MongoDB Atlas or local MongoDB
- npm

## 2. Folder structure
```text
syed-faiq-portfolio/
├── client/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── sections/
│       ├── pages/
│       ├── services/
│       ├── data/
│       ├── App.jsx
│       ├── main.jsx
│       └── index.css
│   ├── .env.example
│   └── package.json
└── server/
    ├── config/
    ├── controllers/
    ├── middleware/
    ├── models/
    ├── routes/
    ├── scripts/
    ├── utils/
    ├── .env.example
    └── package.json
```

## 3. Install and run

### Backend
```bash
cd server
npm install
copy .env.example .env
# Add your MongoDB URI and secrets to .env
npm run seed
npm run dev
```
API runs at `http://localhost:5000`.

### Frontend
Open a second terminal:
```bash
cd client
npm install
copy .env.example .env
npm run dev
```
Client runs at `http://localhost:5173`.

The site works in demo mode without a backend: sample projects, testimonials and blog posts are bundled in the client. The contact form attempts the API when `VITE_API_URL` is configured.

## 4. Environment variables

### server/.env
See `server/.env.example`. Never commit real secrets. Set `CLIENT_URL` to your deployed frontend URL. `ADMIN_EMAIL` and `ADMIN_PASSWORD` are used by the seed script.

### client/.env
Set `VITE_API_URL=http://localhost:5000` for local development.

## 5. API documentation

| Method | Endpoint | Auth | Purpose |
|---|---|---|---|
| GET | `/api/health` | No | Health check |
| POST | `/api/contact` | No | Save contact message |
| GET | `/api/projects` | No | List projects |
| GET | `/api/projects/:id` | No | Get one project |
| GET | `/api/testimonials` | No | List testimonials |
| GET | `/api/blogs` | No | List published posts |
| GET | `/api/blogs/:slug` | No | Get a blog post |
| POST | `/api/auth/login` | No | Admin login |
| POST | `/api/auth/logout` | No | Clear session cookie |
| GET | `/api/auth/me` | Yes | Current admin |
| GET/POST | `/api/admin/projects` | Yes | List/create projects |
| PUT/DELETE | `/api/admin/projects/:id` | Yes | Update/delete project |
| GET/POST | `/api/admin/testimonials` | Yes | List/create testimonials |
| PUT/DELETE | `/api/admin/testimonials/:id` | Yes | Update/delete testimonial |
| GET/POST | `/api/admin/blogs` | Yes | List/create blog posts |
| PUT/DELETE | `/api/admin/blogs/:id` | Yes | Update/delete blog post |
| GET | `/api/admin/messages` | Yes | View contact messages |
| PATCH | `/api/admin/messages/:id/read` | Yes | Mark message as read |
| DELETE | `/api/admin/messages/:id` | Yes | Delete message |

## 6. Deployment

### MongoDB Atlas
1. Create a cluster and database user.
2. Allow your deployment provider to connect (prefer a restricted IP range where possible).
3. Copy the connection string into `MONGO_URI`.

### Render (API)
1. Create a new **Web Service** from the repository.
2. Set root directory to `server`.
3. Build command: `npm install`
4. Start command: `npm start`
5. Add all server environment variables from `.env.example`.
6. Set `CLIENT_URL` to your Vercel frontend URL.

### Vercel (frontend)
1. Import the repository.
2. Set root directory to `client`.
3. Build command: `npm run build`
4. Output directory: `dist`
5. Add `VITE_API_URL=https://your-api.onrender.com`.
6. Redeploy after adding environment variables.

## 7. Admin access
Set `ADMIN_EMAIL` and `ADMIN_PASSWORD` in the server environment, then run `npm run seed`. The seed script creates an admin only if one does not already exist. Do not use a weak password in production.

## 8. Production checklist
- Replace all sample project links and contact details.
- Configure HTTPS, exact CORS origin, and secure cookies.
- Use a strong `JWT_SECRET` and admin password.
- Configure email provider credentials before enabling email notifications.
- Add Cloudinary credentials before implementing production image uploads.
- Add a privacy notice and consent language appropriate to your region.
- Run `npm audit` and review dependency updates before deployment.

## 9. Further improvements
1. Add Cloudinary-backed project image uploads.
2. Add email notifications using Resend or Nodemailer.
3. Add analytics with privacy-friendly consent controls.
4. Add rich markdown editing and image optimization to the CMS.
5. Add automated tests and CI/CD checks.
