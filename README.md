# Campus Club Finder Application
One of the Responsive Application built with React, Tailwind CSS and JavaScript that helps students discover campus clubs, explore upcoming event on each club, and join on the clubs that they are interested in.

# Features
- Responsive Homepage
- Club List Page
    - Responsive Grid View
    - Responsive List View
    - Sorting Function on Clubs (Ascending (A-Z) and Descending (Z-A))
- Club Detail Page
    - Detail information about specific club (Image, Club name, Description, and list of upcoming events)
    - Responsive Design
    - Join Club Functionality (using localStorage)
    - Confirmation Dialog before joining a specific club
    - Toast Notification after successfully joined a club
    - Button Join disabled after joined a specific club (prevent duplication)
- About Page
    - Explain about the application and what techstack used on this project
- Not-Found Page
    - Automatically Trigger if the link that user submit was not found or didn't exist
- Fully Responsive Design

# Techstack
- React
- React Router DOM
- Tailwind CSS
- React icons (library)
- React Toastify (library)
- JavaScript
- Vite

# Project Structure
src/
|-- components
|   |-- page
|   |   |-- Club
|   |   |   |-- Components
|   |   |   |   |-- ClubMenu.jsx
|   |   |   |   |-- GridClub.jsx
|   |   |   |   |-- ListClub.jsx
|   |   |   |-- Club.jsx
|   |   |-- About.jsx
|   |   |-- ClubDetail.jsx
|   |   |-- Home.jsx
|   |   |-- NotFound.jsx
|
|
|   |-- shared
|   |   |-- ConfirmationDialog.jsx
|   |   |-- Footer.jsx
|   |   |-- Layout.jsx
|   |   |-- Navbar.jsx
|
|-- data
|   |-- data.js
|
|-- utils
|   |-- ScrollToTop.jsx
|
|
|-- index.css
|-- main.jsx
|-- router.jsx

# Getting Started
1. Clone the Repository
- git clone <repo-url>

2. Navigate to the project
- cd (name-project)

3. Install Dependencies
- npm install

4. Start Development Server
- npm run dev

Your application will be avaiable at https://localhost:5173

# Local Storage
The application will stores some preferences on localStorage with key:
1. joinedClubs -> Stores the ids of Club that have been joined.
2. clubView -> Stores preferred view of clubs (grid/list)
3. clubSort -> Stores preferred sorting order for club list (asc/desc)

# Documentation
A complete walkthrough of the application, including screenshot and feature explanation can be found in DOCUMENTATION.pdf

# Author
Kevin Petersen
Frontend Bootcamp Assignment Session 5 - React Fundamental