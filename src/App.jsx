import './App.css'
import Todo from "./components/todo"
import Addform from "./components/Addform"
import { Provider } from "react-redux"
import { store } from "./app/store"

function App() {
  return (
    <Provider store={store}>
      <Addform />
      <Todo />
    </Provider>
  )
}

export default App
