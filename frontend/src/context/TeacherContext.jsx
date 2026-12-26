import { createContext, useState } from "react"

export const TeacherContext = createContext()

const TeacherContextProvider = (props) => {

    const [teacherToken, setTeacherToken] = useState(localStorage.getItem('teacherToken') ? localStorage.getItem('teacherToken') : '')

    const [teacherData, setTeacherData] = useState(false)

    const value = {
        teacherData,
        setTeacherData,
        teacherToken,
        setTeacherToken
    }

  return (
    <TeacherContext.Provider value={value}>
        {props.children}
    </TeacherContext.Provider>
  )
}

export default TeacherContextProvider
