import React, { useContext } from 'react'
import { assets } from '../../assets/assets_admin/assets.js'
import { AdminContext } from '../../context/AdminContext'
import { ParentContext } from '../../context/ParentContext'
import { TeacherContext } from '../../context/TeacherContext'
import { StudentContext } from '../../context/StudentContext'
import { useNavigate } from 'react-router-dom'

const PannelNavbar = () => {

    const navigate = useNavigate()

    const {adminToken, setAdminToken} = useContext(AdminContext)
    const {parentToken, setParentToken} = useContext(ParentContext)
    const {teacherToken, setTeacherToken} = useContext(TeacherContext)
    const {studentToken, setStudentToken} = useContext(StudentContext)

    const logout = () => {
        adminToken && setAdminToken('')
        adminToken && localStorage.removeItem('adminToken')

        teacherToken && setTeacherToken('')
        teacherToken && localStorage.removeItem('teacherToken')

        parentToken && setParentToken('')
        parentToken && localStorage.removeItem('parentToken')

        studentToken && setStudentToken('')
        studentToken && localStorage.removeItem('studentToken')
    }
  return (
    <div className='flex justify-between items-center px-4 sm:px-10 py-3 border-b bg-white'>
      <div className="flex items-center gap-2 text-xs">
        <img className='w-36 sm:w-40 cursor-pointer' src={assets.admin_logo} alt="Admin Logo" />
        {/* <p className='border px-2.5 py-0.5 rounded-full border-gray-500 text-gray-600'>
             {adminToken
              ? 'Admin'
              : teacherToken
                ? 'Teacher'
                : parentToken
                  ? 'Parent'
                  : studentToken
                    ? 'Student'
                    : navigate('/')
              }
        </p> */}
      </div>
      <button onClick={logout} className='bg-[#5F6FFF] text-white text-sm px-10 py-2 rounded-full'>Logout</button>
    </div>
  )
}

export default PannelNavbar
