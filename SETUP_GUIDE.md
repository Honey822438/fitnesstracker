# Project Setup Guide

This guide will help you set up the Fitness Tracking Chamber project on your local machine.

## Table of Contents

- [System Requirements](#system-requirements)
- [Initial Setup](#initial-setup)
- [Development Workflow](#development-workflow)
- [Project Configuration](#project-configuration)
- [Troubleshooting](#troubleshooting)
- [Available Scripts](#available-scripts)

## System Requirements

### Required Software

- **Node.js**: Version 18.x or higher
  - Download from [nodejs.org](https://nodejs.org/)
  - Verify installation: `node --version`

- **Package Manager**: pnpm (recommended), npm, or yarn
  - Install pnpm: `npm install -g pnpm`
  - Verify installation: `pnpm --version`

- **Git**: For version control
  - Download from [git-scm.com](https://git-scm.com/)
  - Verify installation: `git --version`

### Recommended Tools

- **VS Code**: Code editor with extensions:
  - ESLint
  - Prettier
  - Tailwind CSS IntelliSense
  - TypeScript and JavaScript Language Features

## Initial Setup

### 1. Clone the Repository

```bash
# Using HTTPS
git clone https://github.com/Malaikaa0/Fitness-tracker-web.git

# Or using SSH
git clone git@github.com:Malaikaa0/Fitness-tracker-web.git

# Navigate to project directory
cd Fitness-tracker-web
```

### 2. Install Dependencies

Using pnpm (recommended):
```bash
pnpm install
```

Using npm:
```bash
npm install
```

Using yarn:
```bash
yarn install
```

This will install all dependencies listed in `package.json`:
- Next.js 15.5
- React 19.1
- TypeScript 5
- Tailwind CSS 4
- shadcn/ui components
- Zustand for state management
- React Hook Form + Zod for form validation
- And more...

### 3. Start Development Server

```bash
pnpm dev
# or
npm run dev
# or
yarn dev
```

The application will start on [http://localhost:3000](http://localhost:3000)

### 4. Verify Installation

1. Open your browser to `http://localhost:3000`
2. You should see the landing page
3. Try navigating to `/register` to create an account
4. Complete the onboarding process
5. Explore the dashboard

## Development Workflow

### Project Structure Overview

```
fitness/
├── app/                    # Next.js 15 App Router
│   ├── layout.tsx         # Root layout with theme provider
│   ├── page.tsx           # Landing page
│   ├── globals.css        # Global styles
│   ├── dashboard/         # Dashboard page
│   ├── login/             # Login page
│   ├── register/          # Registration page
│   ├── onboarding/        # Multi-step onboarding
│   ├── profile/           # User profile
│   ├── workouts/          # Workout tracking pages
│   ├── nutrition/         # Nutrition tracking pages
│   ├── goals/             # Goals management
│   └── settings/          # Settings page
├── components/
│   ├── ui/                # shadcn/ui components
│   ├── layout/            # Layout components
│   │   ├── navbar.tsx
│   │   ├── sidebar.tsx
│   │   └── app-layout.tsx
│   ├── landing/           # Landing page sections
│   ├── theme-provider.tsx
│   └── theme-toggle.tsx
├── lib/
│   ├── store/             # Zustand state stores
│   │   ├── auth-store.ts
│   │   ├── profile-store.ts
│   │   ├── workout-store.ts
│   │   ├── nutrition-store.ts
│   │   └── goals-store.ts
│   └── utils.ts           # Utility functions
├── public/                # Static assets
├── components.json        # shadcn/ui configuration
├── tsconfig.json          # TypeScript configuration
├── tailwind.config.ts     # Tailwind CSS configuration
├── next.config.ts         # Next.js configuration
└── package.json           # Dependencies and scripts
```

### Adding New Features

#### 1. Adding a New Page

```bash
# Create a new page directory
mkdir -p app/my-feature
touch app/my-feature/page.tsx
```

Example page structure:
```typescript
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function MyFeaturePage() {
  return (
    <div className="container max-w-6xl mx-auto p-4 sm:p-6 lg:p-8">
      <h1 className="text-3xl font-bold mb-2">My Feature</h1>
      <p className="text-muted-foreground">Description</p>
      
      <Card>
        <CardHeader>
          <CardTitle>Content</CardTitle>
        </CardHeader>
        <CardContent>
          {/* Your content */}
        </CardContent>
      </Card>
    </div>
  );
}
```

#### 2. Adding a New UI Component (shadcn/ui)

```bash
# List available components
pnpm dlx shadcn@latest add

# Add specific component
pnpm dlx shadcn@latest add button
pnpm dlx shadcn@latest add card
pnpm dlx shadcn@latest add dialog
```

#### 3. Creating a New Zustand Store

```typescript
// lib/store/my-store.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface MyState {
  items: any[];
  addItem: (item: any) => void;
  removeItem: (id: string) => void;
}

export const useMyStore = create<MyState>()(
  persist(
    (set) => ({
      items: [],
      addItem: (item) =>
        set((state) => ({
          items: [...state.items, item],
        })),
      removeItem: (id) =>
        set((state) => ({
          items: state.items.filter((item) => item.id !== id),
        })),
    }),
    {
      name: 'my-storage',
    }
  )
);
```

## Project Configuration

### Environment Variables

Create a `.env.local` file in the root directory (if needed for future API integration):

```env
# Example environment variables
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### TypeScript Configuration

The project uses strict TypeScript settings. Configuration is in `tsconfig.json`:

```json
{
  "compilerOptions": {
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "paths": {
      "@/*": ["./*"]
    }
  }
}
```

### Tailwind CSS

Configuration is in `tailwind.config.ts`. The project uses:
- Custom color scheme with CSS variables
- Dark mode support
- Responsive breakpoints
- Custom animations

### ESLint

Run linting:
```bash
pnpm lint
```

## Troubleshooting

### Common Issues

#### 1. Port Already in Use

If port 3000 is already in use:
```bash
# Kill the process using port 3000 (Windows)
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Or use a different port
pnpm dev -- -p 3001
```

#### 2. Module Not Found Errors

```bash
# Clear cache and reinstall
rm -rf node_modules
rm pnpm-lock.yaml  # or package-lock.json
pnpm install
```

#### 3. TypeScript Errors

```bash
# Restart TypeScript server in VS Code
Ctrl+Shift+P > TypeScript: Restart TS Server
```

#### 4. Tailwind CSS Not Working

```bash
# Make sure Tailwind is properly configured
# Check that globals.css is imported in layout.tsx
# Restart dev server
```

#### 5. LocalStorage Data Issues

Clear browser localStorage:
```javascript
// In browser console
localStorage.clear()
```

### Getting Help

- Check [Next.js Documentation](https://nextjs.org/docs)
- Review [shadcn/ui Documentation](https://ui.shadcn.com/)
- Open an issue on GitHub
- Contact the team

## Available Scripts

All scripts are defined in `package.json`:

### Development
```bash
pnpm dev          # Start development server with Turbopack
pnpm dev -- -p 3001  # Use custom port
```

### Production Build
```bash
pnpm build        # Create production build
pnpm start        # Run production server
```

### Code Quality
```bash
pnpm lint         # Run ESLint
```

### Adding Components
```bash
pnpm dlx shadcn@latest add [component]  # Add shadcn/ui component
```

## Development Best Practices

### 1. Component Structure

- Use "use client" for client components
- Keep components small and focused
- Extract reusable logic into custom hooks
- Use TypeScript interfaces for props

### 2. State Management

- Use Zustand stores for global state
- Use React useState for local state
- Persist important data with Zustand persist middleware
- Keep store logic simple and focused

### 3. Styling

- Use Tailwind CSS utility classes
- Follow mobile-first approach
- Use shadcn/ui components for consistency
- Maintain dark mode compatibility

### 4. Forms

- Use React Hook Form for form handling
- Validate with Zod schemas
- Provide clear error messages
- Handle loading and error states

### 5. File Naming

- Use kebab-case for files: `my-component.tsx`
- Use PascalCase for components: `MyComponent`
- Use camelCase for functions: `myFunction`
- Use UPPERCASE for constants: `MAX_ITEMS`

## Next Steps

After setup:

1. **Explore the codebase**: Start with `app/dashboard/page.tsx`
2. **Review the stores**: Check `lib/store/` for state management
3. **Check components**: Look at `components/ui/` for reusable components
4. **Read the PRD**: See `projectprd.md` for detailed requirements
5. **Join development**: Check the Trello board for tasks

## Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [shadcn/ui Documentation](https://ui.shadcn.com)
- [Zustand Documentation](https://zustand-demo.pmnd.rs/)
- [React Hook Form](https://react-hook-form.com/)
- [Zod Documentation](https://zod.dev/)

---

**Happy Coding! 🚀**
