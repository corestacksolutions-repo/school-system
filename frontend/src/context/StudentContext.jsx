import { createContext, useState } from "react"

export const StudentContext = createContext()

const StudentContextProvider = (props) => {

    const [studentToken, setStudentToken] = useState(localStorage.getItem('studentToken') ? localStorage.getItem('studentToken') : '')

    const [studentData, setStudentData] = useState(false)

    const value = {
        studentData,
        setStudentData,
        studentToken,
        setStudentToken
    }

  return (
    <StudentContext.Provider value={value}>
        {props.children}
    </StudentContext.Provider>
  )
}

export default StudentContextProvider
