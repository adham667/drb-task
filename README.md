
# Driver Scheduling Dashboard

A responsive React + TypeScript + Vite application for managing driver assignments and route scheduling.

## Setup Instructions

1. **Install dependencies:**
   ```powershell
   npm install
   ```
2. **Start the development server:**
   ```powershell
   npm run dev
   ```
3. **Build for production:**
   ```powershell
   npm run build
   ```
4. **Preview production build:**
   ```powershell
   npm run preview
   ```
5. **Lint the code:**
   ```powershell
   npm run lint
   ```

## Assumptions Made

- **Drivers** have a list of unavailable dates (`unavailableDates`).
- **Routes** have a name, date, and assigned driver (or are unassigned).
- A driver cannot be assigned to more than one route per day and cannot be assigned if unavailable.
- The default date for filtering drivers is the current date.
- Past dates are restricted when adding new routes.
- All UI components are designed to be responsive for mobile and medium screens.

## Features Implemented

- **Dashboard:**
  - View all routes and drivers.
  - Assign drivers to routes with availability checks.
  - Filter routes by assignment status.
  - Status column for driver availability on selected date.
  - Responsive design for cards, tables, and modals.
  - Toast notifications for assignment actions.

- **Calendar:**
  - Monthly view with navigation.
  - Each cell shows number of routes and available drivers.
  - Click a day to view detailed modal (routes, available/unavailable drivers).
  - Responsive grid adapts to screen size.

- **Add Driver / Add Route:**
  - Forms for adding new drivers and routes.
  - Route form restricts selection of past dates.

- **Main Layout:**
  - Sidebar navigation for Dashboard, Add Driver, Add Route, and Calendar.
  - Responsive sidebar and content area.

- **Styling:**
  - All major CSS files include responsive rules for mobile and medium screens.
  - Modals and cards are styled for clarity and usability.
