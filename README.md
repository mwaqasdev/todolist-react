# TodoList React App

A minimal, modern Todo List application built with React, Vite, and Tailwind CSS.  
This project demonstrates a clean React setup with hot module replacement, ESLint integration, and Tailwind for rapid UI development.

## Features

- Add, complete, undo, and delete todos
- Responsive, accessible UI using Tailwind CSS
- Instant updates with React state management
- Fast development experience powered by Vite
- ESLint configuration for code quality

### Upcoming Features

- **Edit Todos:** Update the text of existing todos directly in the list
- **Pomodoro Sessions:** Integrate Pomodoro timers to boost productivity
- **Persistent Storage:** Save todos in local storage or cloud
- **Due Dates & Reminders:** Set deadlines and receive notifications
- **Statistics Dashboard:** Track productivity and completed tasks

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or newer recommended)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

### Installation

Clone the repository and install dependencies:

```sh
git clone https://github.com/mwaqasdev/todolist-react.git
cd todolist-react
npm install
```

### Running in Development

Start the development server:

```sh
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser to view the app.

### Building for Production

To build the app for production:

```sh
npm run build
```

Preview the production build locally:

```sh
npm run preview
```

## Project Structure

```
├── public/             # Static assets
│   └── vite.svg
├── src/                # Source code
│   ├── App.jsx         # Main App component
│   ├── App.css         # Tailwind import for App styles
│   ├── index.css       # Tailwind import for global styles
│   ├── main.jsx        # Entry point
│   └── assets/
│       └── react.svg
├── index.html          # HTML template
├── package.json        # Project metadata and scripts
├── vite.config.js      # Vite configuration
├── eslint.config.js    # ESLint configuration
└── README.md           # Project documentation
```

## Technologies Used

- [React](https://react.dev/) (v19)
- [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [ESLint](https://eslint.org/)

## Customization

- **Styling:** Modify [`src/App.css`](src/App.css) or [`src/index.css`](src/index.css) to adjust Tailwind styles.
- **Logic:** Update [`src/App.jsx`](src/App.jsx) for new features or UI changes.
- **Configuration:** Adjust [`vite.config.js`](vite.config.js) or [`eslint.config.js`](eslint.config.js) as needed.

## License

This project is licensed under the [MIT License](LICENSE).

## Author

Muhammad Waqas

---

Feel free to open issues or submit pull
