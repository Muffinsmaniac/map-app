# Technical Specification

## 1. Project Scope

This specification covers the technical decisions for the application's
**MUST HAVE** requirements.

The application will allow users to: - Create an account, log in and log
out. - View an interactive map. - Save personal location
recommendations. - View recommendations from users they follow. - Follow
other users and see their activity. - Create trips and invite other
users. - Suggest locations within shared trips. - Comment on and vote
for trip suggestions.

Features currently classified as SHOULD HAVE or COULD HAVE are not part
of this specification yet.

## 2. Technology Stack

  Area                     Technology
  ------------------------ ---------------------------
  Frontend                 React + TypeScript
  Backend                  C# / ASP.NET Core Web API
  ORM                      Entity Framework Core
  Database                 Azure SQL
  Map rendering            MapLibre GL JS
  Backend testing          xUnit
  Frontend hosting         Azure Static Web Apps
  Backend hosting          Azure Container Apps
  Infrastructure as Code   Terraform
  CI/CD                    GitHub Actions
  Editor                   Visual Studio Code

A map tile provider will supply the geographical data and map style used
by MapLibre GL JS. The specific provider has not been selected yet.

## 3. System Architecture

The application will use a frontend/backend architecture:

1.  The React frontend displays the application and map.
2.  The frontend communicates with the backend through a REST API.
3.  The ASP.NET Core backend handles application logic, authentication,
    authorisation and data management.
4.  Entity Framework Core handles communication between the backend and
    the database.
5.  Azure SQL stores the application's persistent data.

The frontend will be hosted using Azure Static Web Apps, while the
backend will run in Azure Container Apps.

## 4. Authentication and Authorisation

-   ASP.NET Core Identity will handle user registration, login and
    account management.
-   JWT (JSON Web Tokens) will be used for authenticated communication
    between the frontend and backend.
-   Users must authenticate before accessing protected application
    functionality.
-   The backend will verify user permissions for protected operations.
-   Users must only be able to modify their own recommendations.
-   Only members of a trip can access its private content and
    participate in its planning.
-   Trip permissions must distinguish between trip creators and other
    members.

## 5. Database Design

### 5.1 Database technology and approach

-   Azure SQL will be used as the relational database.
-   Entity Framework Core will be used as the ORM.
-   The project will use the **Code First** approach.
-   Database schema changes will be managed using EF Core migrations.

### 5.2 Main entities

The initial conceptual database model contains the following entities:

  -----------------------------------------------------------------------
  Entity                              Purpose
  ----------------------------------- -----------------------------------
  `User`                              User accounts, based on ASP.NET
                                      Core Identity

  `Follow`                            Relationships between users who
                                      follow one another

  `Location`                          Shared geographical information,
                                      such as name, coordinates and
                                      description

  `Recommendation`                    A user's personal saved
                                      recommendation, referencing a
                                      location

  `Trip`                              A trip created by a user

  `TripMember`                        Connects users to trips and stores
                                      their role

  `TripSuggestion`                    A location suggested within a trip

  `Comment`                           A comment written by a user on a
                                      trip suggestion

  `Vote`                              A user's vote on a trip suggestion
  -----------------------------------------------------------------------

### 5.3 Main relationships

-   A user can follow many other users, and can be followed by many
    users.
-   A user can save many recommendations.
-   Each recommendation belongs to one user and references one location.
-   A user can create many trips.
-   A trip can have many members, and a user can belong to many trips.
-   A trip can contain many suggestions.
-   Each trip suggestion references a location and the user who
    suggested it.
-   A trip suggestion can have many comments and votes.
-   Each comment and vote belongs to a user.

`Follow` and `TripMember` are joining entities that connect users to
other users or trips.

### 5.4 Database modelling notes

-   `ApplicationUser` will use ASP.NET Core Identity. Additional profile
    fields can be added if needed.
-   `Location` stores the geographical information separately from how
    that location is used in the application.
-   `Recommendation` and `TripSuggestion` are separate entities, even
    when they reference the same location.
-   The initial model is conceptual. Exact columns, key types,
    constraints and deletion behaviours will be decided during
    implementation.
-   A unique constraint should prevent a user from creating duplicate
    votes for the same trip suggestion. Whether users can change an
    existing vote can be decided when implementing voting.

## 6. Map

-   MapLibre GL JS will be used to render and interact with the map.
-   A map tile provider will supply the map's geographical data and
    style.
-   The specific tile provider has not yet been chosen.
-   The map will display saved recommendations and trip suggestions
    using their stored coordinates.

External place information, such as automatically retrieved photographs,
ratings and opening hours, is outside the current MUST scope.

## 7. Testing

-   xUnit will be used for backend tests.
-   Backend API endpoints and core application logic should be tested.
-   Frontend functionality will be tested separately. The specific
    frontend testing tools have not yet been selected.

## 8. Infrastructure and Deployment

-   Azure Static Web Apps will host the frontend.
-   Azure Container Apps will host the backend API.
-   Azure SQL will host the application database.
-   Terraform will be used to define and manage Azure infrastructure.
-   GitHub Actions will handle CI/CD.

The current GitHub Actions workflow runs backend and frontend checks and
deploys the frontend to Azure Static Web Apps. Deployment of the backend
to Azure Container Apps will need to be configured separately.
