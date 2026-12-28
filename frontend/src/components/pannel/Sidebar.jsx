import { NavLink } from 'react-router-dom'
import { TbLayoutSidebarLeftExpand } from "react-icons/tb";
import { TbLayoutSidebarLeftCollapseFilled } from "react-icons/tb";
import { IoCreate } from "react-icons/io5";
import { RiArrowDropDownLine } from "react-icons/ri";
import { useState } from 'react';
import { GraduationCap, IdCard, ShieldCheck } from 'lucide-react';
import profileImage from '../../assets/images/campus-life/chisomo-banda.jpg'

const Sidebar = () => {

    const [sideNav, setSideNav] = useState(false)

  return (
    <div className='min-h-screen sticky top-0   bg-blue-950 text-white flex flex-col px-2'>
        <div className={!sideNav ? "flex flex-col gap-5 items-end" : 'hidden'}>
            <TbLayoutSidebarLeftExpand
                size={30}
                className='cursor-pointer '
                onClick={() => setSideNav(!sideNav)}
            />

            <IoCreate
                size={30}
                className='cursor-pointer '
            />

            <RiArrowDropDownLine
                size={30}
                className='cursor-pointer'
            />
        </div>

        <div className={
            sideNav 
            ?
            'w-[250px] z-50 flex flex-col'
            :
            'hidden'
        }>

            <div className="flex justify-end">
                <TbLayoutSidebarLeftCollapseFilled
                    size={30}
                    className='cursor-pointer text-black'
                    onClick={() => setSideNav(!sideNav)}
                />  
            </div>

            {/* <h3 className='p-4 text-lg border-b border-gray-50'>
                Week#: Date
            </h3> */}

            <div className="px-6 pt-8 pb-6 flex flex-col items-center text-center border-b border-blue-900">
                <div className="w-28 h-28 rounded-full border-4 border-white/90 bg-blue-900 overflow-hidden flex items-center justify-center shadow-md mb-4">
                    {sideNav? (
                        <img
                        src={profileImage}
                        alt="fullName"
                        className="w-full h-full object-cover"
                        />
                    ) : (
                        <GraduationCap className="w-12 h-12 text-blue-200" />
                    )}
                </div>

                <h1 className="text-lg font-bold tracking-tight text-white">
                Chisomo Banda
                </h1>
                <p className="text-xs text-blue-200 mt-1">
                Staff ID · TC001
                </p>

                <span className="mt-3 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-yellow-700 text-white">
                <ShieldCheck className="w-3 h-3" />
                Verified Faculty
                </span>
          </div>

            <nav className='mt-3 flex flex-col gap-2 p-4 text-white'>
                <NavLink 
                    to='/admin-dashboard'
                        className={`w-full flex items-center gap-3 px-3.5 py-2 rounded-md text-sm font-medium transition-colors ${
                            true
                            ? "bg-blue-800 text-white border-l-4 border-yellow-700"
                            : "text-blue-100 hover:bg-blue-900/70 hover:text-white border-l-4 border-transparent"
                        }`}
                        >
                   <IoCreate
                        size={24}
                        className=''
                    /> 
                  <span>Dashboard</span>
                     
                </NavLink>

                <NavLink 
                    to='/teachers'
                        className={`w-full flex items-center gap-3 px-3.5 py-2 rounded-md text-sm font-medium transition-colors ${
                            false
                            ? "bg-blue-800 text-white border-l-4 border-yellow-700"
                            : "text-blue-100 hover:bg-blue-900/70 hover:text-white border-l-4 border-transparent"
                        }`}
                        >
                   <IoCreate
                        size={24}
                        className=''
                    /> 
                  <span>Teachers</span>
                     
                </NavLink>

                <NavLink 
                    to='/parents'
                        className={`w-full flex items-center gap-3 px-3.5 py-2 rounded-md text-sm font-medium transition-colors ${
                            false
                            ? "bg-blue-800 text-white border-l-4 border-yellow-700"
                            : "text-blue-100 hover:bg-blue-900/70 hover:text-white border-l-4 border-transparent"
                        }`}
                        >
                   <IoCreate
                        size={24}
                        className=''
                    /> 
                  <span>Parents</span>
                     
                </NavLink>

                <NavLink 
                    to='/students'
                        className={`w-full flex items-center gap-3 px-3.5 py-2 rounded-md text-sm font-medium transition-colors ${
                            false
                            ? "bg-blue-800 text-white border-l-4 border-yellow-700"
                            : "text-blue-100 hover:bg-blue-900/70 hover:text-white border-l-4 border-transparent"
                        }`}
                        >
                   <IoCreate
                        size={24}
                        className=''
                    /> 
                  <span>Students</span>
                     
                </NavLink>

                <NavLink 
                    to='/classes'
                        className={`w-full flex items-center gap-3 px-3.5 py-2 rounded-md text-sm font-medium transition-colors ${
                            false
                            ? "bg-blue-800 text-white border-l-4 border-yellow-700"
                            : "text-blue-100 hover:bg-blue-900/70 hover:text-white border-l-4 border-transparent"
                        }`}
                        >
                   <IoCreate
                        size={24}
                        className=''
                    /> 
                  <span>Classes</span>
                     
                </NavLink>

            </nav>

            <div className="p-4 border-t border-blue-900 space-y-2">
                <button
                    type="button"
                  
                    className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-md border border-blue-700 text-xs font-semibold text-blue-100 hover:bg-blue-900 transition-colors"
                >
                <IdCard className="w-3.5 h-3.5 text-yellow-500" />
                    View National ID
                </button>
                <p className="text-[11px] text-blue-300 text-center">
                Registered 2027-01-06
                </p>
          </div>

        </div>
    </div>
  )
}

export default Sidebar
