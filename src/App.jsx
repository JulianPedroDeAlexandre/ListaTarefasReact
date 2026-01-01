import TaskForm from "./components/form/TaskForm"
import Title from "./components/header/Title"
import TaskIten from "./components/item/TaskIten"
import TaskList from "./components/list/TaskList"

import "./globals/globals.css"

function App() {

  return (
    <>
      <main className="container">
      <Title/>
      <TaskForm/>
      <TaskIten>
        <TaskList/>
      </TaskIten>
      </main>
    </>
  )
}

export default App
