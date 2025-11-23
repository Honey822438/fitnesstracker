# Fitness Tracking Chamber 💪

A comprehensive web-based fitness tracking application built with Next.js, TypeScript, and modern UI components. Track your workouts, monitor nutrition, set goals, and visualize your fitness journey.

![Next.js](https://img.shields.io/badge/Next.js-15.5-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38bdf8)
![License](https://img.shields.io/badge/license-MIT-green)

## ✨ Features

### Sprint 1 (Completed) ✅
- **Authentication System**
  - Email/password registration and login
  - Session management with Zustand
  - Protected routes
  - Form validation with Zod

- **Profile Management**
  - Multi-step onboarding process
  - Personal information (age, gender, height, weight)
  - Fitness level selection
  - Goal preferences
  - Workout and dietary preferences

- **Workout Tracking**
  - Log exercises with sets, reps, and duration
  - Quick-select common exercises
  - Workout history with filtering
  - Sort by date or number of exercises
  - Edit and delete workouts

### Sprint 2 (Completed) ✅
- **Nutrition Tracking**
  - Log meals with full macro breakdown (calories, protein, carbs, fat)
  - Quick-add common foods
  - Daily nutrition summary with progress bars
  - Filter by meal type (Breakfast, Lunch, Dinner, Snacks)
  - Calorie target warnings
  - Date-based meal history

- **Goal Setting**
  - Create goals (weight, workout frequency, calorie target, custom)
  - Progress tracking with visual indicators
  - Update goal progress
  - Goal completion celebrations
  - Active and completed goals management

- **Enhanced Dashboard**
  - Weekly workout stats
  - Today's nutrition overview
  - Active goals widget
  - Quick action buttons
  - Motivational quotes

### Additional Features
- **Responsive Design**: Mobile, tablet, and desktop optimized
- **Dark/Light Mode**: Theme toggle with persistence
- **Data Persistence**: LocalStorage integration via Zustand
- **Modern UI**: shadcn/ui components with Tailwind CSS
- **Type Safety**: Full TypeScript implementation

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+ 
- **pnpm** (recommended) or npm/yarn
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Malaikaa0/Fitness-tracker-web.git
   cd Fitness-tracker-web
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   # or
   npm install
   # or
   yarn install
   ```

3. **Run the development server**
   ```bash
   pnpm dev
   # or
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
pnpm build
pnpm start
```

## 📁 Project Structure

```
fitness/
├── app/                          # Next.js App Router pages
│   ├── dashboard/               # Main dashboard
│   ├── login/                   # Authentication pages
│   ├── register/
│   ├── onboarding/              # User profile setup
│   ├── profile/                 # User profile & settings
│   ├── workouts/                # Workout tracking
│   │   ├── log/                # Log new workout
│   │   └── history/            # Workout history
│   ├── nutrition/               # Nutrition tracking
│   │   └── log/                # Log meals
│   ├── goals/                   # Goal management
│   └── settings/                # App settings
├── components/
│   ├── ui/                      # shadcn/ui components
│   ├── layout/                  # Layout components (Navbar, Sidebar)
│   └── landing/                 # Landing page components
├── lib/
│   ├── store/                   # Zustand state management
│   │   ├── auth-store.ts       # Authentication state
│   │   ├── profile-store.ts    # User profile state
│   │   ├── workout-store.ts    # Workout data state
│   │   ├── nutrition-store.ts  # Nutrition data state
│   │   └── goals-store.ts      # Goals state
│   └── utils.ts                 # Utility functions
└── public/                      # Static assets
```

## 🛠️ Tech Stack

### Frontend
- **Framework**: [Next.js 15.5](https://nextjs.org/) (App Router)
- **Language**: [TypeScript 5](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **UI Components**: [shadcn/ui](https://ui.shadcn.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **State Management**: [Zustand](https://zustand-demo.pmnd.rs/)

### Form & Validation
- **Forms**: [React Hook Form](https://react-hook-form.com/)
- **Validation**: [Zod](https://zod.dev/)

### Utilities
- **Date Handling**: [date-fns](https://date-fns.org/)
- **Notifications**: [Sonner](https://sonner.emilkowal.ski/)
- **Theme**: [next-themes](https://github.com/pacocoursey/next-themes)

## 📖 Usage Guide

### First Time Setup

1. **Register an Account**
   - Navigate to `/register`
   - Fill in your email, name, and password
   - Complete the multi-step onboarding

2. **Complete Onboarding**
   - Step 1: Personal information (age, gender, height, weight)
   - Step 2: Select fitness level
   - Step 3: Choose your goals
   - Step 4: Set preferences (optional)

3. **Start Tracking**
   - Log your first workout
   - Track your meals
   - Set your first goal

### Logging Workouts

1. Navigate to **Workouts → Log Workout**
2. Select workout date
3. Add exercises:
   - Choose from quick-select or enter manually
   - Set reps, sets, and duration
   - Add notes (optional)
4. Click **Save Workout**

### Tracking Nutrition

1. Navigate to **Nutrition → Log Meal**
2. Select meal type (Breakfast/Lunch/Dinner/Snack)
3. Enter food details or quick-add from common foods
4. Fill in nutritional information
5. Click **Log Meal**

### Setting Goals

1. Navigate to **Goals**
2. Click **Create New Goal**
3. Select goal type (Weight, Workout Frequency, Calorie Target, Custom)
4. Fill in target value and date
5. Track progress and update regularly

## 🎨 Customization

### Theme

Toggle between light and dark mode using the theme switcher in the navbar.

### Adding New Exercises

Common exercises can be added by modifying the `commonExercises` array in:
```typescript
app/workouts/log/page.tsx
```

### Adding Common Foods

Extend the `commonFoods` array in:
```typescript
app/nutrition/log/page.tsx
```

## 🧪 Development

### Adding shadcn/ui Components

```bash
pnpm dlx shadcn@latest add [component-name]
```

### Code Formatting

The project uses ESLint for code quality:
```bash
pnpm lint
```

## 📊 Sprint Progress

- ✅ **Sprint 1**: Authentication, Profile, Workout Tracking
- ✅ **Sprint 2**: Nutrition Tracking, Goals, Enhanced Dashboard
- 🔄 **Sprint 3**: Progress Charts, Workout Library, Diet Plans (Upcoming)
- ⏳ **Sprint 4**: Polish, About/Contact, Data Export (Planned)

## 👥 Team

- **Rehan Ahmed** (i243012) - Scrum Master
- **Malaika** (i243098) - Product Owner
- **Omama Mubashir** (i243007) - Development Team

## 📝 License

This project is licensed under the MIT License.

## 🔗 Links

- **GitHub Repository**: [https://github.com/Malaikaa0/Fitness-tracker-web](https://github.com/Malaikaa0/Fitness-tracker-web)
- **Trello Board**: [https://trello.com/b/sPvFqKns/fitness-tracker-web](https://trello.com/b/sPvFqKns/fitness-tracker-web)
- **Project Documentation**: See `projectprd.md` for detailed requirements

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📧 Support

For support and questions, please open an issue on GitHub or contact the team members.

---

**Built with ❤️ for ISE Project 2025**
