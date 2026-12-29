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

        navigate('/')
    }
  return (
    <div className='flex justify-between items-center px-4 sm:px-10 py-3 border-b border-gray-200 bg-white'>
      <div className="flex items-center gap-2 text-xs">
          <div className="flex gap-2 items-center leading-tight">
              <div className="size-10 font-semibold flex items-center justify-center p-2 rounded-full bg-yellow-700">
                <p className="m-auto text-white font-bold">P</p>
              </div>


              <div className="flex flex-col font-bold leading-tight tracking-wider text-blue-800 text-lg">
                  
                  <p className="">
                      Paulendo 
                  </p> 
                  <p className="-mt-[6px]">
                      Acadamy
                  </p> 
                  
              </div>
                       
          </div>
        {/*<img className='w-36 sm:w-40 cursor-pointer' src={assets.admin_logo} alt="Admin Logo" />*/}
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
