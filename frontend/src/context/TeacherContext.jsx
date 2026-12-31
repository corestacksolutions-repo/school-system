import axios from "axios"
import { createContext, useState } from "react"
import { toast } from 'react-toastify'

export const TeacherContext = createContext()

const TeacherContextProvider = (props) => {

    const [teacherToken, setTeacherToken] = useState(localStorage.getItem('teacherToken') ? localStorage.getItem('teacherToken') : '')

    const [teacherData, setTeacherData] = useState(false)

    const backendUrl = import.meta.env.VITE_BACKEND_URL


    const getTeacherProfile = async () => {
        try {
            
            const {
                data
            } = await axios.get(backendUrl+`/api/teacher/get-profile`, {
                headers: {teacherToken}
            })

            console.log(data)

            if (data.success) {
                setTeacherData(data.teacherProfile)
                console.log(data.teacherProfile)
            }else {
                toast.error(data.message)
            }

        } catch (error) {
            toast.error(error.message)
        }
    }

    const value = {
        teacherData,
        setTeacherData,
        teacherToken,
        setTeacherToken,
        getTeacherProfile
    }

  return (
    <TeacherContext.Provider value={value}>
        {props.children}
    </TeacherContext.Provider>
  )
}

export default TeacherContextProvider
