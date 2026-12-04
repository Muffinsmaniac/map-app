# Map app
Users add markers to a map and share it with friends.
Later: friends add their own markers for trip planning.

## Stack
Frontend: React + TypeScript (src/web)
Backend: C# / ASP.NET Core Web API (.NET 10), EF Core (src/api)
Tests: xUnit (tests/api)
Azure: Static Web Apps, Container Apps, Azure SQL
Infrastructure: Terraform (infra)
CI/CD: GitHub Actions
Editor: VS Code

## How to work
- I'm using this project to learn Azure, CI/CD and DevOps.
  Explain your choices, especially for infrastructure.
- Propose a plan before larger changes.
- Keep changes small and add tests.
- Never commit secrets.
- Ask before running anything that changes Azure resources.
- Show me the terraform plan before any apply.
- Never commit Terraform state files.