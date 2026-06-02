# Notes App - Vanilla JavaScript CRUD Application

A responsive Notes Management Application built using HTML, CSS, and Vanilla JavaScript. Users can create, edit, delete, search, and manage notes with persistent Local Storage support and Dark/Light theme switching.

---

## Live Demo

https://arpit9320.github.io/notes-app/

---


## Features

- Create Notes
- Edit Existing Notes
- Delete Notes
- Search Notes Instantly
- Dark / Light Theme Toggle
- Theme Persistence using Local Storage
- Notes Persistence using Local Storage
- Responsive Design
- Unique ID Based Note Management
- Modal Based Note Viewing and Editing

---


## Technologies Used

- HTML5
- CSS3
- JavaScript (ES6)
- Local Storage API

---


## Technical Highlights

- Implemented full CRUD (Create, Read, Update, Delete) functionality for note management
- Used Event Delegation to handle dynamically generated note cards efficiently
- Persisted application data using the Local Storage API
- Implemented Dark/Light theme persistence across browser sessions
- Generated unique identifiers for notes to prevent conflicts during editing and deletion
- Built dynamic modals using JavaScript DOM manipulation
- Applied responsive design principles for desktop and mobile devices
- Used data attributes (`dataset`) to associate UI elements with application data
- Implemented real-time search filtering without page reloads

---


## Application Flow

1. User creates a note through the form modal
2. Note receives a unique ID
3. Note is stored in Local Storage
4. Notes are dynamically rendered to the DOM
5. Event Delegation handles user interactions
6. Updates are synced back to Local Storage
7. UI re-renders automatically

---


## Architecture

The application follows a simple client-side architecture:

- UI Layer (HTML/CSS)
- State Management using JavaScript Arrays
- Persistent Storage using Local Storage
- Event-Driven User Interactions
- Dynamic DOM Rendering

---


## Project Structure

```text
notes-app/
│
├── index.html
├── style.css
├── script.js
├── README.md
│
└── screenshots/
```

---


## Project Statistics

- ~900 lines of code
- 3 Core Files (HTML, CSS, JavaScript)
- 10+ Sample Notes Included
- 10+ User-facing Features
- Mobile Responsive
- Local Storage Based Persistence
- Dark / Light Theme Support

---


## Browser Compatibility

Tested on:

- Google Chrome
- Microsoft Edge
- Samsung Internet Browser
- Mobile Chrome (Android)

---


## What I Learned

While building this project, I improved my understanding of:

- DOM Manipulation
- Event Delegation
- CRUD Operations
- Local Storage
- Dynamic Element Creation
- Theme Persistence
- Responsive Design
- Unique ID Based Data Management
- Modal Handling

---


## JavaScript Concepts Demonstrated

- DOM Manipulation
- Event Delegation
- Array Methods (filter, findIndex, forEach)
- Local Storage API
- Template-Based Dynamic Rendering
- Dataset Attributes
- Form Handling
- Conditional Rendering
- Theme Persistence
- Unique ID Management

---


## Challenges Faced

- Managing note updates without losing data
- Implementing reliable note identification using IDs
- Handling dynamically created elements with event delegation
- Supporting browsers without crypto.randomUUID()
- Making the application responsive across devices

---


## Future Improvements

- Note Categories
- Pin Important Notes
- Drag and Drop Note Organization
- Export Notes as PDF
- Cloud Sync
- User Authentication

---


## Screenshots

### Dark Mode Home

![Dark Mode](screenshots/Dark-mode-Home.png)

### Light Mode Home

![Light Mode](screenshots/Light-mode-home.png)

### Create Note Modal

![Create Note](screenshots/Create-note-modal.png)

### Edit Note Modal

![Edit Note](screenshots/Edit-note-modal.png)

### View Note Modal

![View Note](screenshots/View-note-modal.png)

---

## Mobile Screenshots

### Mobile Dark Mode

![Mobile Dark](screenshots/Mobile-Dark-mode-home.jpg)

### Mobile Light Mode

![Mobile Light](screenshots/Mobile-light-mode-home.jpg)

### Mobile Create Note

![Mobile Create](screenshots/Mobile-create-note-modal.jpg)

### Mobile Edit Note

![Mobile Edit](screenshots/Mobile-edit-note-modal.jpg)

### Mobile View Note

![Mobile View](screenshots/Mobile-View-note-modal.jpg)

---


## Author

Hritik Srivastava

GitHub: https://github.com/Arpit9320