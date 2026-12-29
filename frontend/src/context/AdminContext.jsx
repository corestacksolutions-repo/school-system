import { createContext, useState } from "react"
import { toast } from 'react-toastify'
import axios from 'axios'

export const AdminContext = createContext()

const AdminContextProvider = (props) => {

    const [adminToken, setAdminToken] = useState(localStorage.getItem('adminToken') ? localStorage.getItem('adminToken') : '')

    const [adminData, setAdminData] = useState(false)

    const [teachers, setTeachers] = useState([])
    const [parents, setParents] = useState([])
    const [students, setStudents] = useState([])
    const [classes, setClasses] = useState([])

    const backendUrl = import.meta.env.VITE_BACKEND_URL



        const getAllTeachers = async () => {
        console.log(`We are currently in the getAllTeachers function`)
        try {
            const { data } = await axios.get(backendUrl+`/api/admin/all-teachers`,  {
                headers: {adminToken}
            })

            console.log(data)

            if (data.success) {
                setTeachers(data.teachers)
                console.log(`Teachers: `, data.teachers.length)
            }else {
                toast.error(data.message)
            }
        } catch (error) {
            toast.error(error.message)
        }
    }

    const getAllParents = async () => {
        console.log(`We are currently in the getAllparents function`)
        try {
            const { data } = await axios.get(backendUrl+`/api/admin/all-parents`,  {
                headers: {adminToken}
            })

            console.log(data)

            if (data.success) {
                setParents(data.parents)
                console.log(data.parents)
            }else {
                toast.error(data.message)
            }
        } catch (error) {
            toast.error(error.message)
        }
    }

    const getAllStudents = async () => {
        console.log(`We are currently in the getAllStudents function`)
        try {
            const { data } = await axios.get(backendUrl+`/api/admin/all-students`,  {
                headers: {adminToken}
            })

            console.log(data)

            if (data.success) {
                setStudents(data.students)
                console.log(data.students)
            }else {
                toast.error(data.message)
            }
        } catch (error) {
            toast.error(error.message)
        }
    }

    const getAllClasses = async () => {
        console.log(`We are currently in the getAllclasses function`)
        try {
            const { data } = await axios.get(backendUrl+`/api/admin/all-classes`,  {
                headers: {adminToken}
            })

            console.log(data)

            if (data.success) {
                setClasses(data.classes)
                console.log(data.classes)
            }else {
                toast.error(data.message)
            }
        } catch (error) {
            toast.error(error.message)
        }
    }

  
const removeEntry = async (id, type) => {
    try {

      console.log(id, type)

        const { data } = await axios.post(
            `${backendUrl}/api/admin/remove-entry`,
            { id, type },
            {
                headers: { adminToken }
            }
        );

        if (data.success) {
            toast.success(data.message);

            // Refresh the relevant list
            switch (type) {
                case "teacher":
                    getAllTeachers();
                    break;

                case "parent":
                    getAllParents();
                    break;

                case "student":
                    getAllStudents();
                    break;

                case "class":
                    getAllClasses();
                    break;

                default:
                    break;
            }

        } else {
            toast.error(data.message);
        }

    } catch (error) {
        toast.error(
            error.response?.data?.message ||
            error.message ||
            "Something went wrong."
        );
    }
};





    

    const value = {
        adminData,
        setAdminData,
        adminToken,
        setAdminToken,
        getAllTeachers,
        teachers,
        setTeachers,
        getAllParents,
        parents,
        setParents,
        getAllStudents,
        students,
        setStudents,
        getAllClasses,
        classes,
        setClasses,
        removeEntry
    }

  return (
    <AdminContext.Provider value={value}>
        {props.children}
    </AdminContext.Provider>
  )
}

export default AdminContextProvider
