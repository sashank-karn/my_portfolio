# Sashank Karn Portfolio

A professional engineering-focused portfolio currently running in frontend-only mode with local data.

## Highlights

- Dark, modern portfolio design tailored for AI + IoT + software positioning
- Modular React architecture with reusable section and component system
- Data-driven structure for projects, skills, education/experience, and achievements
- Frontend-only runtime without backend dependency
- Contact form opens local mail client with pre-filled message
- SEO metadata, responsive layout, smooth scrolling, and polished interactions

## Tech Stack

### Frontend

- React 18
- React Router
- Vite
- CSS (custom design system)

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
	server/ (optional, not required for current frontend-only mode)
```

## Environment Setup

1. Create client env (optional):

```bash
cp client/.env.example client/.env
```

2. Optional server env if you want backend later:

```bash
cp server/.env.example server/.env
```

## Run Commands

### Install All Dependencies

```bash
npm run install-all
```

### Run Frontend in Development

```bash
npm run dev
```

- Frontend: http://localhost:5173

### Optional Backend Commands (not required for current mode)

```bash
npm run server
```

```bash
npm run start
```

### Build Frontend for Production

```bash
npm run build
```

## Where to Update Content

- Profile and social placeholders:
	- `client/src/data/portfolioConfig.js`

- Website section data (projects, skills, experience, achievements):
	- `client/src/data/portfolioData.js`

## Deployment Notes

- Frontend can be deployed directly to Vercel/Netlify.
- No backend or database is required for current mode.

## Re-enable Backend Later

Backend code is still present in `server/` if you want to switch back to API + MongoDB mode in the future.
