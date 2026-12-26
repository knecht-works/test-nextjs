<div align="center">

  <img src="https://knecht.works/styleguide/favicon/favicon.svg" alt="Knecht" width="112" height="112">

# test-nextjs

<p>
  <img src="https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white" alt="Next.js 16">
  <img src="https://img.shields.io/badge/Node-22-5FA04E?logo=nodedotjs&logoColor=white" alt="Node 22">
  <img src="https://img.shields.io/badge/PostgreSQL-any-4169E1?logo=postgresql&logoColor=white" alt="PostgreSQL">
  <img src="https://img.shields.io/badge/Knecht-e2e%20fixture-b7f8a2?labelColor=09090b" alt="Knecht e2e fixture">
  <img src="https://img.shields.io/badge/license-MIT-blue" alt="MIT License">
</p>

</div>

A Next.js project **without a ddev config**, used as an end-to-end test fixture for [Knecht](https://knecht.works). Knecht generates the environment from the repo's own files: Node from `.nvmrc`, npm from `package-lock.json`, the dev server from the `dev` script and a PostgreSQL database from the `DATABASE_URL` in `.env.example`. The start page reads and writes a `notes` table in that database.

## Setup

Requires Node 22 and a PostgreSQL database.

```bash
npm install
cp .env.example .env    # point DATABASE_URL at your database
npm run dev             # http://localhost:3000
```

## URLs

| Role  | URL                               |
| ----- | --------------------------------- |
| Site  | `http://localhost:3000`           |
| Notes | `http://localhost:3000/api/notes` |
