# Udacity React Native CRM Project

Hybrid CRM mobile app built with React Native + Expo for Android and iOS.

## Features

- Welcome screen
- Region list screen
- Customers by region screen
- Customer detail screen
- New customer screen
- Edit customer screen
- Redux Toolkit store with Redux Saga
- AsyncStorage persistence
- Local notifications for customer follow-up reminders

## Architecture

- `App.tsx`
- `src/navigation`
- `src/screens`
- `src/components`
- `src/features/customer`
- `src/features/init`
- `src/store`
- `src/utilities`
- `src/services`

## Install and run

```bash
npm install
npm run start
```

## Rubric notes

- Uses React Navigation stack to access all screens.
- Uses shared components (`src/components/Button.tsx`).
- Uses create/edit customer form with data updates.
- Persists customers with AsyncStorage key `@crm/customers_v1`.
- Schedules reminders using `expo-notifications`.
- Includes clear storage action on Welcome screen.
