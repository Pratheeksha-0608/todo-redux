# Todo Redux App

A simple React + Redux application built with Vite. This project demonstrates how Redux Toolkit is used to manage application state for a todo list in a clean and predictable way.

## Redux usage in this project

### Store setup

The Redux store is created in `src/app/store.js` using `configureStore` from Redux Toolkit:

- `import todoreducer from '../features/todo/todoslice'`
- `configureStore({ reducer: todoreducer })`

This provides a centralized state container for the app.

### Todo slice

The todo logic lives in `src/features/todo/todoslice.js`:

- `initialState` contains the `todos` array
- reducers include:
  - `addtodo` to add a new task
  - `deletetodo` to remove a todo by id
  - `markasdone` to mark a todo complete

Redux Toolkit automatically generates action creators from these reducers.

### Provider

The app wraps the component tree with React Redux `Provider` in `src/App.jsx`:

```jsx
<Provider store={store}>
  <Addform />
  <Todo />
</Provider>
```

This makes the Redux store available to all components inside the tree.

### Component usage

- `src/components/Addform.jsx` dispatches the `addtodo` action when the form is submitted.
- `src/components/Todo.jsx` reads state from the store with `useSelector(state => state.todos ?? [])` and dispatches `deletetodo` when a task is deleted.

### Hooks used

- `useSelector` reads values from Redux state
- `useDispatch` dispatches actions to update state

## Folder structure

- `src/app/store.js` — Redux store configuration
- `src/features/todo/todoslice.js` — todo slice, reducers, and actions
- `src/components/Addform.jsx` — form to add new todos
- `src/components/Todo.jsx` — renders todo list and delete buttons

## Running the project

Install dependencies:

```bash
npm install
```

Start the dev server:

```bash
npm run dev
```

Open the app at `http://localhost:5173`.

## Notes

This project uses Redux Toolkit for simpler reducer logic and action creation, while React Redux hooks keep component code concise and declarative.