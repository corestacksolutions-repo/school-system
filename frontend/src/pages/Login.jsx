import { useContext, useState } from "react"
import { AppContext } from "../context/AppContext"
import { useNavigate } from "react-router-dom"
import axios from 'axios'
import { toast } from 'react-toastify'
import { AdminContext } from "../context/AdminContext"
import { ParentContext } from "../context/ParentContext"
import { StudentContext } from "../context/StudentContext"
import { TeacherContext } from "../context/TeacherContext"

const Login = () => {
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    })

    const {
        userState,
        backendUrl
    } = useContext(AppContext)

    const {
        setAdminToken
    } = useContext(AdminContext)

    const {
        setParentToken
    } = useContext(ParentContext)

    const {
        setStudentToken
    } = useContext(StudentContext)

    const {
        setTeacherToken
    } = useContext(TeacherContext)

    const navigate = useNavigate()

    const handleInputChange = async (e) => {
        const {name, value} = e.target

        setFormData(prev => ({
            ...prev,
            [name]: value
        }))
    }


        const handleSubmit = async (e) => {
        e.preventDefault()

        try {
            const payload = {
                email: formData.email,
                password: formData.password
            }

            console.log(payload)

            console.log(userState)
            console.log(backendUrl)

            if (userState === 'Admin') {
                console.log(`Submitting as Admin`)

                const {
                    data
                } = await axios.post(backendUrl+`/api/admin/login`, 
                    payload
                )
                console.log(data)
                
                if (data.success) {
                    localStorage.setItem('adminToken', data.token)
                    setAdminToken(data.token)
                    navigate('/admin-dashboard', {replace: true})
                }else {
                    toast.error(data.message)
                }

                // navigate('/admin-dashboard')
                
                console.log(data, data.token)
            }else if (userState === 'Teacher') {
                console.log(`Submitting as a Teacher`)
                console.log(payload)

                const {
                    data
                } = await axios.post(backendUrl+`/api/teacher/login`,
                    payload
                )

                console.log(data)

                if (data.success) {
                    localStorage.setItem('teacherToken', data.teacherToken)
                    setTeacherToken(data.teacherToken)
                    navigate('/teacher-dashboard', {replace: true})
                    console.log(data.teacherToken)
                }else {
                    toast.error(data.message)
                }

                // navigate('/teacher-dashboard')
            }else if (userState === 'Parent') {
                console.log(`Submitting as a Parent`)
                console.log(payload)


                const {
                    data
                } = await axios.post(backendUrl+`/api/parent/login`,
                    payload
                )

                console.log(data)

                if (data.success) {
                    localStorage.setItem('parentToken', data.parentToken)
                    setParentToken(data.parentToken)
                    navigate('/parent-dashboard', {replace: true})
                    console.log(data.parentToken)
                }else {
                    toast.error(data.message)
                }
            }else if (userState === 'Student') {
                console.log(`Submitting as a Student`)
                console.log(payload)

                const {
                    data
                } = await axios.post(backendUrl+`/api/student/login`,
                    payload
                )

                if (data.success) {
                    localStorage.setItem('studentToken', data.studentToken)
                    setStudentToken(data.studentToken)
                    navigate('/student-dashboard', {replace: true})
                    console.log(data.studentToken)
                }else {
                    toast.error(data.message)
                }
            }else {
                navigate('/')
            }
        } catch (error) {
            toast.error(error.message)
        }
    }


  return (
        <form onSubmit={handleSubmit} className='min-h-[80vh] flex items-center'>
        <div className="flex flex-col gap-3 m-auto items-start p-8 min-w-[340px] sm:min-w-96 border rounded-xl text-[#5E5E5E] text-sm shadow-lg">
            <p className='text-2xl font-semibold m-auto'>
                <span className='text-[#5F6FFF]'>
                    {userState}
                </span> Login

                
            </p>

            <div className="w-full">
                <p>Email</p>
                <input type="email" name="email" value={formData.email} onChange={handleInputChange} required 
                    className='border border-[#DADADA] rounded w-full p-2 mt-1'
                />
            </div>
            <div className="w-full">
                <p>Password</p>
                <input type="password" name="password" value={formData.password} onChange={handleInputChange} required 
                    className='border border-[#DADADA] rounded w-full p-2 mt-1'
                />
            </div>
            <button className='bg-blue-900 text-white w-full py-2 rounded-md text-base'>
                Login
            </button>

            {/* {
                state === 'Admin'
                ? <p>Doctor Login? <span className='text-[#5F6FFF] underline cursor-pointer' onClick={() => setState('Doctor')}>Click here</span></p>
                : <p>Admin Login? <span className='text-[#5F6FFF] underline cursor-pointer' onClick={() => setState('Admin')}>Click here</span></p>
            } */}
        </div>
    </form>

  )
}

export default Login
