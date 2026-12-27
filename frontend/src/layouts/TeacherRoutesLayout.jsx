import { Outlet } from 'react-router-dom'
import PannelNavbar from '../components/pannel/PannelNavbar'
import Sidebar from '../components/pannel/Sidebar'
import { useContext } from 'react'
import { TeacherContext } from '../context/TeacherContext'


const TeacherRoutesLayout = () => {

const { teacherToken } = useContext(TeacherContext)

    // if (!teacherToken) {
    //     return <Navigate to="/login" replace />
    // }

  return (
    <div className="w-full flex items-start min-h-screen bg-[#F8F9FD]">
            <Sidebar />
            
            <div className="w-full">
                <PannelNavbar/>
                <main className="flex-1 min-w-0 px-4 sm:px-10 py-3">
                    <Outlet />
                </main>
            </div>
    </div>
  )
}

export default TeacherRoutesLayout
