
# React Todo App

This is a simple and modern Todo List application built with React and Vite. It allows users to add, complete, and delete tasks, with persistent storage using localStorage. The UI is styled with Bootstrap and custom CSS.

## Features
- Add new tasks
- Mark tasks as completed
- Delete tasks
- Persistent storage (tasks are saved in your browser)
- Responsive and clean UI

## Demo
Live demo: [React Todo App](https://dheerajsai24.github.io/react-todo-app)

## Getting Started

Follow these steps to run the project locally:

### Prerequisites
- [Node.js](https://nodejs.org/) (v16 or higher recommended)
- [npm](https://www.npmjs.com/) (comes with Node.js)

### Installation
1. **Clone the repository:**
	 ```powershell
	 git clone https://github.com/dheerajsai24/react-todo-app.git
	 cd react-todo-app
	 ```
2. **Install dependencies:**
	 ```powershell
	 npm install
	 ```
3. **Start the development server:**
	 ```powershell
	 npm run dev
	 ```
4. Open [http://localhost:5173](http://localhost:5173) in your browser.

## Project Structure

```
src/
	App.jsx         # Main app component
	App.css         # App styles
	index.css       # Global styles
	main.jsx        # Entry point
	components/
		TaskItem.jsx  # Task item component
	assets/
		react.svg     # React logo
public/
	vite.svg        # Vite logo
index.html        # HTML template
vite.config.js    # Vite configuration
eslint.config.js  # ESLint configuration
```

## Deployment

This project is configured to deploy to GitHub Pages. To deploy:

```powershell
npm run deploy
```

## License
This project is open source and available under the [MIT License](LICENSE).

## Author
Made by [Dheeraj Sai](https://github.com/dheerajsai24)
