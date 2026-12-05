# SPEC Portal

The official portal for SPEC — a central hub for members, projects, and community activities.

## Overview

SPEC Portal brings the community together in one place:

- **Members** — profiles, roles, and teams.
- **Projects** — showcase ongoing and completed work.
- **Events & announcements** — stay up to date with what's happening.
- **Resources** — learning materials, docs, and useful links.

## Status

🚧 Early development — structure and features are being defined.

## Getting Started

Setup and usage instructions will be added as the project evolves.

## Maintained by

[SPEC Developers](https://github.com/SPEC-DEVELOPERS-ORG)

## Project Structure

This project is organized as a monorepo with three applications sharing **one** centralized backend:

```
spec-portal/
├── backend/     # Database, auth, shared services, APIs, core business logic (single source of truth)
├── dashboard/   # Admin dashboard — own env config, administrative operations
└── frontend/    # User-facing app — user interactions and role-based access control (RBAC)
```

> **Important:** The dashboard and frontend both connect to the **same** backend. Do not create separate backends for them.

Mentors initialize each of the three applications and keep the implementation clean.
