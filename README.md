# 3laWain - Frontend

## Overview

3laWain ("على وين", _where to?_) is a web app for discovering bahraini events, exploring their activities and menus, and building and sharing plans. This is the React client for the [3laWain backend](https://github.com/KAlalwani/3laWain_backend).

## Screenshots

![Home page](./home.png)

## Technologies Used

- React
- Vite
- Tailwind CSS 4
- Axios
- ESLint

## Getting Started

You need a recent version of Node.js and the backend running.

1. Clone the repository and install the dependencies:

   ```sh
   git clone https://github.com/KAlalwani/3laWain_frontend.git
   cd 3laWain_frontend
   npm install
   ```

2. Create a `.env` file:

   ```env
   VITE_BACK_END_SERVER_URL=http://localhost:3000
   ```

3. Start the app, then open http://localhost:5173:

   ```sh
   npm run dev
   ```

Use `npm run build` for a production build and `npm run lint` to check the code.

## User Stories

**As a visitor, I want to:**

- browse events and view their details, activities, menus, and plans.
- read the comments and ratings left by other users.
- create an account and sign in.

**As a user, I want to:**

- save events and plans so I can find them later.
- rate events and plans.
- create, edit, and delete my own plans for an event.
- write, edit, and delete my comments on activities.
- see my saved events, saved plans, plans, and comments in my profile.

**As an admin, I want to:**

- create, edit, and delete events, activities, locations, and menu items.
- upload photos and change their order.
- delete inappropriate plans and comments.

## Database Design

The frontend stores only the sign-in token, in local storage. All other data comes from the API; see [Database Design in the backend README](https://github.com/KAlalwani/3laWain_backend#database-design).

## Routes

| Route                                                              | Page                                          | Access    |
| ------------------------------------------------------------------ | --------------------------------------------- | --------- |
| `/`                                                                | List all events                               | Public    |
| `/sign-up`                                                         | Sign-up form                                  | Public    |
| `/sign-in`                                                         | Sign-in form                                  | Public    |
| `/events/:eventId`                                                 | Event details                                 | Public    |
| `/events/:eventId/activities`                                      | Event activities                              | Public    |
| `/events/:eventId/activities/:activityId`                          | Activity details, menu, and comments          | Public    |
| `/events/:eventId/plans/:planId`                                   | Plan details                                  | Public    |
| `/events/:eventId/plans/new`                                       | New plan form                                 | User      |
| `/events/:eventId/plans/:planId/edit`                              | Edit plan form                                | User      |
| `/profile`                                                         | Profile with saved items, plans, and comments | User      |
| `/dashboard`                                                       | Welcome page                                  | Signed in |
| `/admin/events/new`                                                | New event form                                | Admin     |
| `/admin/events/:eventId/edit`                                      | Edit event form                               | Admin     |
| `/admin/events/:eventId/locations/new`                             | New location form                             | Admin     |
| `/admin/events/:eventId/activities/new`                            | New activity form                             | Admin     |
| `/admin/events/:eventId/activities/:activityId/edit`               | Edit activity form                            | Admin     |
| `/admin/events/:eventId/activities/:activityId/items/new`          | New menu item form                            | Admin     |
| `/admin/events/:eventId/activities/:activityId/items/:itemId/edit` | Edit menu item form                           | Admin     |
| `*`                                                                | Not found page                                | Public    |

## Features

- Sign up, sign in, and sign out with JWT
- Pages protected by role (user or admin)
- Event, activity, and menu browsing
- Plans built from an event's activities, with a description for each
- Saving and star ratings for events and plans
- Comments with ratings on activities
- Profile page with the user's activity
- Admin forms with photo upload and ordering

## Future Enhancements

- Search and filter events by date, price, and category
- Arabic language support
- Interactive map for event locations
- Event reminders and notifications
- Social sharing for plans

## Credits

- Team: Nawraa Ahmed, Hajar Alsaleh, and Khadija Alalwani
- Fonts: [Baloo Bhaijaan 2 and Rubik](https://fonts.google.com/) from Google Fonts
