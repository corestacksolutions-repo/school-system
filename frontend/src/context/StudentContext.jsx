import { createContext, useState } from "react"
import { toast } from "react-toastify"
import axios from "axios"

export const StudentContext = createContext()

const StudentContextProvider = (props) => {

    const [studentToken, setStudentToken] = useState(localStorage.getItem('studentToken') ? localStorage.getItem('studentToken') : '')

    const [studentData, setStudentData] = useState(false)

        const backendUrl = import.meta.env.VITE_BACKEND_URL


    const getStudentProfile = async () => {
            try {
                
                const {
                    data
                } = await axios.get(backendUrl+`/api/student/get-profile`, {
                    headers: {studentToken}
                })
    
                console.log(data)
    
                if (data.success) {
                    setStudentData(data.studentProfile)
                    console.log(data.studentProfile)
                }else {
                    toast.error(data.message)
                }
    
            } catch (error) {
                toast.error(error.message)
            }
        }

    const value = {
        studentData,
        setStudentData,
        studentToken,
        setStudentToken,
        getStudentProfile
    }

  return (
    <StudentContext.Provider value={value}>
        {props.children}
    </StudentContext.Provider>
  )
}

export default StudentContextProvider
