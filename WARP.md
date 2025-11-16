# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project Overview

This is an Angular 18 fullstack application with Server-Side Rendering (SSR) support. The project uses a module-based architecture (not standalone components) and includes an Express server for SSR and future backend API endpoints.

## Development Commands

### Starting the Application

- **Development server (client-only)**: `npm start` or `ng serve`
  - Runs at http://localhost:4200/
  - Hot reload enabled

- **Production SSR server**: `npm run serve:ssr:appname`
  - First build with `ng build`
  - Server runs at http://localhost:4000 (configurable via PORT env var)

### Building

- **Development build**: `ng build --configuration development`
- **Production build**: `ng build`
  - Output directory: `dist/appname/`
  - Includes both browser and server bundles
- **Watch mode**: `npm run watch`

### Testing

- **Run unit tests**: `npm test` or `ng test`
  - Uses Karma + Jasmine
  - Tests files follow `*.spec.ts` pattern

### Code Generation

Angular CLI schematics are configured for **non-standalone** components/directives/pipes:

- **Component**: `ng generate component component-name`
- **Service**: `ng generate service services/service-name`
- **Other**: `ng generate directive|pipe|guard|interface|enum|module`

Components are prefixed with `app-` (configured in angular.json).

## Architecture

### Frontend Structure

The application uses **NgModule-based architecture** (not standalone):

- **Entry points**:
  - Client: `src/main.ts` → `AppModule`
  - Server: `src/main.server.ts` → `AppModule` (server config)

- **Routing**: Defined in `app-routing.module.ts`
  - Main routes: `/home`, `/appareils`, `/contact`, `/login`, `/appareil/:id`
  - Fallback redirects to `/home`

- **Core components**:
  - `AppareilDashboardComponent`: Main list view for "appareils" (devices)
  - `AppareilDetailComponent`: Detail view with route parameter `:id`
  - `WelcomeComponent`: Home page
  - `AuthentifComponent`: Login page
  - `ContactComponent`: Contact page

### Services Pattern

Services are centralized in `src/app/services/` and use Angular's dependency injection:

- `AppareilService`: Manages device data
  - Has both local mock data (`appareilList`) and HTTP methods for backend API
  - API endpoint: `http://localhost:3001/api/appareils/`
  - Currently uses local mock data; HTTP calls are commented out

### Data Models

Models are defined in `src/app/models/` as TypeScript classes (not interfaces):

- `Appareil`: Represents a device with `name` and `status` properties

### Backend Structure

- **Server**: `server.ts` (Express + Angular SSR)
  - Serves static files from `dist/appname/browser/`
  - Uses `@angular/ssr` CommonEngine for server-side rendering
  - Template comment indicates REST API endpoints can be added at `/api/**` routes
  - Currently no backend API implemented; service expects API at port 3001

### SSR Configuration

- SSR enabled in `angular.json` with prerendering
- Server entry point: `server.ts`
- Bootstrap module: imported from `src/main.server.ts`
- Hydration enabled via `provideClientHydration()` in app module

## Styling

- Global styles: `src/styles.css`
- Bootstrap 5.3.8 included via npm and imported in angular.json
- Component-specific styles use `.component.css` files

## TypeScript Configuration

- **Strict mode enabled** with additional strictness:
  - `noImplicitReturns`, `noFallthroughCasesInSwitch`
  - `noPropertyAccessFromIndexSignature`
- Target: ES2022
- Experimental decorators enabled (required for Angular)
- Angular strict templates enabled

## Important Notes

- When generating new components/directives/pipes, they will **not** be standalone by default
- New components must be manually declared in the appropriate module
- The service layer is prepared for backend integration but currently uses mock data
- To connect to the backend API, uncomment the HTTP calls in components and ensure backend runs on port 3001
