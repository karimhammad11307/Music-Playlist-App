🎵 React Music Library App

A modern, responsive single-page application (SPA) built with React that allows users to browse a music collection, view song details, and manage a personalized list of favorite tracks.

This project demonstrates a Component-Based Architecture with a focus on separation of concerns, custom hooks for logic abstraction, and persistent local storage.

✨ Key Features

Browse Music: View a curated list of songs with artist information.

Song Details: Click any song to view deep details (Duration, Artist, Title) in a dedicated view.

Favorites System: Mark songs as "Favorites" with a heart icon.

Dynamic UI: Buttons change color (Green/Red) and text based on status.

Visual Feedback: Toast notifications appear when adding/removing songs.

Data Persistence: Uses LocalStorage to save the user's favorite songs. Data remains even after refreshing the page or closing the browser.

Responsive Design: Fully optimized for mobile, tablet, and desktop using Tailwind CSS.

🛠️ Technical Stack & Concepts

React (v18+): Functional Components & Hooks.

State Management: useState for UI state, useEffect for side effects.

Custom Hooks: Created useFavorites.js to abstract the logic of storage and state management away from the UI.

Styling: Tailwind CSS for utility-first, responsive styling.

Architecture: Separation of Concerns (Logic vs. UI).

📂 Project Structure

The codebase is organized to ensure scalability and maintainability:

src/
├── components/          # Pure UI Components (Presentational)
│   ├── SongList.jsx     # Renders the list of songs
│   └── SongDetails.jsx  # Renders the detailed card view
├── hooks/               # Logic & State Abstraction
│   └── useFavorites.js  # Custom Hook handling LocalStorage & Favorite logic
├── App.jsx              # Main Controller (The "Orchestrator")
└── main.jsx             # Entry point


🚀 How to Run Locally

Clone the repository:

git clone https://github.com/karimhammad11307/Music-Playlist-App/


Navigate to the project folder:

cd music-app


Install dependencies:

npm install


Start the development server:

npm run dev
# or
npm start


🧠 Architectural Decisions

1. Custom Hook (useFavorites)

Instead of cluttering the main component with complex logic, I extracted the "Favorites" functionality into a custom hook.

Benefit: This makes the logic reusable and keeps the UI components clean and focused purely on rendering.

2. Local Storage Implementation

To provide a better user experience, the app persists data using the browser's Local Storage.

Lazy Initialization: The state initializes by reading from storage only once (on mount) to optimize performance.

3. Component Communication

The App.jsx acts as the "Source of Truth," passing data down via props and receiving actions via callback functions (e.g., onToggleFavorite).
