# Project Overview

This project is a collaborative travel-planning application built around an interactive map.

Users can save personal recommendations, follow other users and see their recommendations. They can also create trips, invite other users and collaboratively plan trips by suggesting locations, commenting and voting.

The project is also a learning project. The developer is using it to gain practical experience with:
- React and TypeScript
- C# and ASP.NET Core
- Microsoft Azure
- CI/CD
- DevOps and Infrastructure as Code

**Important:** Explain technical decisions and help the developer understand how things work. Do not simply implement things without explanation.

## Documentation

The project has two main specification documents:

- `docs/USER_REQUIREMENTS.md` – describes what the application must do.
- `docs/TECHNICAL_SPECIFICATION.md` – describes the chosen technologies, architecture and technical decisions.

Read these documents when working on relevant features.

The MUST HAVE requirements are the current development scope. Do not implement SHOULD HAVE or COULD HAVE features unless explicitly asked.

## Technology Stack

### Frontend
- React
- TypeScript
- Vite
- MapLibre GL JS for map rendering

### Backend
- C#
- ASP.NET Core Web API
- Entity Framework Core

### Database
- Azure SQL
- Entity Framework Core Code First
- EF Core Migrations

### Authentication
- ASP.NET Core Identity for user registration, login and account management.
- JWT (JSON Web Tokens) for authenticated communication between the frontend and backend.

### Azure and DevOps
- Azure Static Web Apps – frontend hosting.
- Azure Container Apps – backend hosting.
- Azure SQL – database hosting.
- Terraform – Infrastructure as Code.
- GitHub Actions – CI/CD.

### Testing
- xUnit for backend testing.
- Frontend testing tools have not yet been selected.

## Core Application Requirements

### User accounts
- Users can register, log in and log out.
- Users can delete their accounts and associated data.

### Map and recommendations
- Users have an interactive map after logging in.
- Users can place markers to save recommendations.
- Users can view, edit and delete their own recommendations.
- Users can view recommendations from people they follow.
- Users can hide recommendations they do not want to see.

### Social features
- Users can follow other users.
- Following is unilateral: users do not need to approve followers.
- Followers can see the recommendations and activity of users they follow.

### Trip planning
- Users can create trips and invite other users.
- Trip members can suggest locations and activities.
- Trip members can comment on and vote for suggestions.

## Important Technical Decisions

### Architecture
- React frontend communicates with an ASP.NET Core REST API.
- The backend handles application logic, authentication, authorisation and data management.
- EF Core handles database communication.
- Azure SQL stores persistent application data.

### Database model

The initial conceptual model consists of:

- `ApplicationUser` – user accounts, based on ASP.NET Core Identity.
- `Follow` – relationships between users.
- `Location` – shared geographical information.
- `Recommendation` – a user's personal recommendation.
- `Trip` – a created trip.
- `TripMember` – users belonging to a trip, including their roles.
- `TripSuggestion` – a location suggested within a trip.
- `Comment` – comments on trip suggestions.
- `Vote` – votes on trip suggestions.

Personal recommendations and trip suggestions are separate entities but can reference the same `Location`.

Use EF Core Code First and migrations to manage database schema changes.

The model is conceptual and can be refined as implementation progresses. Do not introduce unnecessary entities or abstractions.

### Map
- MapLibre GL JS renders the map.
- A map tile provider is required, but the provider has not yet been selected.
- External place information providers are outside the current MUST scope.

## How to Work

### Teaching and explanations
- This is a learning project. Explain choices and their reasoning, especially regarding Azure, infrastructure, CI/CD and DevOps.
- Prefer practical, beginner-friendly explanations.
- Explain unfamiliar concepts when introducing them.
- Be direct and honest. If something is uncertain or has limitations, say so.
- Avoid unnecessary complexity and overengineering.

### Planning and implementation
- Propose a plan before making larger changes.
- Keep changes small and focused.
- Implement incrementally rather than changing many unrelated things at once.
- Add or update tests when implementing functionality.
- Explain what was changed and why.
- Do not silently make major architectural decisions. Discuss alternatives when a decision has meaningful consequences.

### Azure and infrastructure safety
- Never run commands that create, modify or delete Azure resources without asking for explicit permission first.
- Always show the Terraform plan and explain the proposed changes before running `terraform apply`.
- Never run `terraform apply` without explicit approval.
- Never commit secrets, credentials, connection strings or API keys.
- Never commit Terraform state files (`.tfstate` or `.tfstate.backup`).
- Be careful with commands that can destroy resources or data. Explain their consequences before asking for approval.

### Git and version control
- Do not commit changes unless explicitly asked.
- Do not push changes unless explicitly asked.
- Keep commits focused and descriptive.
- Never include secrets or generated sensitive files in commits.

## Development Principles

- Prefer straightforward solutions over unnecessary abstractions.
- Follow established conventions for the chosen technologies.
- Keep the frontend, backend and database responsibilities clearly separated.
- Enforce authorisation in the backend, not just in the frontend.
- Avoid implementing features outside the agreed scope without discussing them first.
