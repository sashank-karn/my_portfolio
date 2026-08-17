# Sashank Karn Portfolio

A professional engineering-focused portfolio with static local portfolio data and a small MongoDB-backed contact API.

## Highlights

- Dark, modern portfolio design tailored for AI + IoT + software positioning
- Modular React architecture with reusable section and component system
- Data-driven structure for projects, skills, education/experience, and achievements
- Static portfolio content kept in the frontend
- Contact form stores messages through the Express and MongoDB API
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
server/ (contact-message API)
```

## Environment Setup

1. Create client env (optional):

```bash
cp client/.env.example client/.env
```

2. Create server env for the contact API:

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

### Run the Contact API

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


- Profile and social details:
	- `client/src/data/portfolioConfig.js`

- Website section data (projects, skills, experience, achievements):
	- `client/src/data/portfolioData.js`

## Deployment Notes

- Deploy the frontend and the contact API separately, configuring the frontend API base URL and server-side MongoDB credentials.
