import { RouterProvider } from "react-router-dom"
import router from './Routes'
import AppContextProvider from "./context/AppContext"
import AdminContextProvider from "./context/AdminContext"
import TeacherContextProvider from "./context/TeacherContext"
import ParentContextProvider from "./context/ParentContext"
import StudentContextProvider from "./context/StudentContext"

const App = () => {
  return (
    <AdminContextProvider>
      <TeacherContextProvider>
        <ParentContextProvider>
          <StudentContextProvider>
            <AppContextProvider>
              <RouterProvider router={router} />
            </AppContextProvider>
          </StudentContextProvider>
        </ParentContextProvider>
      </TeacherContextProvider>
    </AdminContextProvider>
  )
}

export default App
