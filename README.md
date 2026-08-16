# Sashank Karn Portfolio (MERN)

A professional engineering-focused portfolio built with the MERN stack.

## Highlights

- Dark, modern portfolio design tailored for AI + IoT + software positioning
- Modular React architecture with reusable section and component system
- Express + MongoDB backend with models, controllers, routes, and middleware
- Data-driven structure for projects, skills, education/experience, and achievements
- Contact form persisted to MongoDB
- SEO metadata, responsive layout, smooth scrolling, and polished interactions

## Tech Stack

### Frontend

- React 18
- React Router
- Vite
- CSS (custom design system)

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- Helmet, CORS, Morgan, Dotenv

## Project Structure

```text
Portfolio/
	client/
		src/
			components/
			pages/
			sections/
			data/
			hooks/
			services/
			assets/
			styles/
	server/
		config/
		controllers/
		data/
		middleware/
		models/
		routes/
		utils/
```

## Environment Setup

1. Create server env:

```bash
cp server/.env.example server/.env
```

2. Create client env (optional override):

```bash
cp client/.env.example client/.env
```

### Required Server Variables

```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/sashank_portfolio
CLIENT_URL=http://localhost:5173
```

### Optional Client Variable

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

## MongoDB Setup (Local)

1. Install MongoDB Community Edition.
2. Start MongoDB service.
3. Ensure this URI works:

```text
mongodb://127.0.0.1:27017/sashank_portfolio
```

4. On backend startup, initial portfolio documents are seeded if collections are empty.

## Run Commands

### Install All Dependencies

```bash
npm run install-all
```

### Run Frontend + Backend in Development

```bash
npm run dev
```

- Frontend: http://localhost:5173
- Backend: http://localhost:5000

### Run Services Individually

Frontend:

```bash
npm run client
```

Backend:

```bash
npm run server
```

### Build Frontend for Production

```bash
npm run build
```

### Start Backend in Production Mode

```bash
npm run start
```

## API Endpoints

### Health

- `GET /api/health`

### Projects

- `GET /api/projects`
- `POST /api/projects`
- `PUT /api/projects/:id`
- `DELETE /api/projects/:id`

### Skills

- `GET /api/skills`
- `POST /api/skills`
- `PUT /api/skills/:id`
- `DELETE /api/skills/:id`

### Experience / Education

- `GET /api/experience`
- `POST /api/experience`
- `PUT /api/experience/:id`
- `DELETE /api/experience/:id`

### Achievements

- `GET /api/achievements`
- `POST /api/achievements`
- `PUT /api/achievements/:id`
- `DELETE /api/achievements/:id`

### Contact Messages

- `POST /api/contact`
- `GET /api/contact`
- `PATCH /api/contact/:id/status`

## Where to Update Content

- Profile and social placeholders:
	- `client/src/data/portfolioConfig.js`
- Seed portfolio data:
	- `server/data/portfolioSeed.js`

## Deployment Notes

- Frontend can be deployed to Vercel/Netlify.
- Backend can be deployed to Render/Railway/Azure App Service.
- Use a managed MongoDB service (MongoDB Atlas) for production.
- Set production environment variables in your hosting platform.

## Optional Admin Extension Path

Backend already includes CRUD routes required for an admin dashboard. You can add admin auth and a protected React admin panel later without restructuring the API.
