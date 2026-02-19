# KOAH Egzersiz App

## Overview

KOAH Egzersiz is a mobile health application built for COPD (Chronic Obstructive Pulmonary Disease) patients in Turkey. It provides guided exercise programs including breathing exercises, warm-up routines, strength training, and stretching — all designed to improve respiratory function and quality of life. The app is part of a research study examining the effects of mobile app-delivered exercise programs on COPD patients' quality of life and respiratory functions.

The app is built with Expo (React Native) for the frontend and Express.js for the backend, designed to run on both mobile devices and web browsers.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend (Expo / React Native)

- **Framework**: Expo SDK 54 with React Native 0.81, using the new architecture
- **Routing**: expo-router with file-based routing and typed routes
  - Tab navigation with 3 tabs: Exercises (index), Info, Profile
  - Dynamic routes: `category/[id]` and `exercise/[id]`
  - Native tab support with `expo-router/unstable-native-tabs` when liquid glass is available (iOS 26+), fallback to classic tabs
- **State Management**: Local state with React hooks; exercise completion data persisted via `@react-native-async-storage/async-storage`
- **Data Fetching**: `@tanstack/react-query` with a custom `apiRequest` helper that points to the Express backend via `EXPO_PUBLIC_DOMAIN`
- **UI/UX**: 
  - Custom fonts via `@expo-google-fonts/nunito` (Regular, SemiBold, Bold, ExtraBold)
  - Animations with `react-native-reanimated` (FadeInDown, FadeInRight, FadeInUp)
  - Haptic feedback via `expo-haptics`
  - Linear gradients via `expo-linear-gradient`
  - Safe area handling via `react-native-safe-area-context`
  - Platform-specific adaptations for web, iOS, and Android
- **Exercise Data**: Currently stored as static constants in `constants/exercises.ts`, `constants/health-tips.ts`, and `constants/info.ts` — not fetched from the database
- **Language**: All UI text is in Turkish

### Backend (Express.js)

- **Runtime**: Node.js with TypeScript, compiled via `tsx` in dev and `esbuild` for production
- **Server**: Express 5 with a custom CORS setup supporting Replit domains and localhost
- **API Pattern**: Routes registered in `server/routes.ts`, intended to be prefixed with `/api`
- **Storage**: Currently uses in-memory storage (`MemStorage` class in `server/storage.ts`) with a `Map` for users. The `IStorage` interface is defined for future database integration.
- **Static Serving**: In production, serves a static landing page and Expo web build from `dist/`

### Database Schema (Drizzle ORM + PostgreSQL)

- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema** (`shared/schema.ts`): Single `users` table with `id` (UUID, auto-generated), `username` (unique text), and `password` (text)
- **Validation**: Uses `drizzle-zod` to generate Zod schemas for insert operations
- **Migrations**: Configured via `drizzle.config.ts`, output to `./migrations/` directory
- **Current State**: Schema is defined but the app primarily uses in-memory storage. Database can be provisioned and pushed with `npm run db:push`

### Build & Deployment

- **Development**: Two parallel processes — `expo:dev` for Expo and `server:dev` for the Express backend
- **Production Build**: Custom build script (`scripts/build.js`) that starts Metro, fetches the web bundle, and saves static files. Server is bundled with esbuild.
- **Environment**: Designed for Replit deployment, using `REPLIT_DEV_DOMAIN` and `REPLIT_DOMAINS` environment variables

### Key Design Decisions

1. **Static exercise data over database**: Exercise content is hardcoded in TypeScript constants rather than stored in the database. This simplifies the app for research purposes and ensures offline availability. If exercises need to be dynamic/editable, they should be migrated to the database.

2. **AsyncStorage for progress tracking**: Exercise completion is tracked client-side via AsyncStorage rather than server-side. This means progress is device-local and not synced across devices.

3. **In-memory storage with database-ready interface**: The `IStorage` interface in `server/storage.ts` abstracts storage operations, making it straightforward to swap `MemStorage` for a Drizzle-based implementation when needed.

4. **Light theme only**: The color scheme in `constants/colors.ts` only defines a `light` theme. The app uses a medical/health-oriented green color palette (emerald primary).

## External Dependencies

- **PostgreSQL**: Database configured via `DATABASE_URL` environment variable, managed through Drizzle ORM. Used for user data persistence.
- **Expo Services**: Build and development toolchain. No EAS (Expo Application Services) configuration detected.
- **Google Fonts**: Nunito font family loaded via `@expo-google-fonts/nunito` (fetched at runtime).
- **No external APIs**: The app currently doesn't integrate with external health APIs, authentication providers, or analytics services. All content is self-contained.