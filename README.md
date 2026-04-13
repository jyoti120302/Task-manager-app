# React Native Task Manager Assignment

A small React Native (Expo + TypeScript) task manager app implementing CRUD, API integration, local persistence, search, and filters.

## Features

- Create, edit, and delete user tasks
- Mark tasks as completed/pending
- Task fields: title, description, category, due date, status
- Three screens:
  - Home (task list + search/filters)
  - Task detail
  - Add/Edit task form
- API integration from JSONPlaceholder todos
- Local persistence for user-created tasks using AsyncStorage
- Search by title
- Filter by status and category

## Tech Stack

- Expo
- React Native
- TypeScript
- React Navigation (native stack)
- AsyncStorage

## Run Locally

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the app:

   ```bash
   npm run start
   ```

3. Open in:
   - Android emulator/device (`a` in terminal)
   - iOS simulator/device (`i` in terminal, on macOS)
   - Expo Go app by scanning the QR code

## Project Structure

- `App.tsx` - app bootstrap, navigation, and global task state logic
- `src/screens` - Home, TaskDetails, TaskForm screens
- `src/components` - reusable UI pieces (`TaskCard`, `FilterBar`)
- `src/services` - API fetching logic
- `src/storage` - AsyncStorage helpers
- `src/types` - shared TypeScript types
- `src/utils` - utility helpers

## Notes

- Imported API tasks are displayed and can toggle status, but edit/delete is restricted to user-created tasks.
- User-created tasks persist between app restarts.
