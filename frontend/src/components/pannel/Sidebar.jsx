import { NavLink } from 'react-router-dom'
import { TbLayoutSidebarLeftExpand } from "react-icons/tb";
import { TbLayoutSidebarLeftCollapseFilled } from "react-icons/tb";
import { IoCreate } from "react-icons/io5";
import { RiArrowDropDownLine } from "react-icons/ri";
import { useState } from 'react';

const Sidebar = () => {

    const [sideNav, setSideNav] = useState(false)

  return (
    <div className='min-h-screen relative   bg-[#E5DCC9] p-2'>
        <div className={!sideNav ? "flex flex-col gap-5 items-end" : 'hidden'}>
            <TbLayoutSidebarLeftExpand
                size={30}
                className='cursor-pointer text-black'
                onClick={() => setSideNav(!sideNav)}
            />

            <IoCreate
                size={30}
                className='cursor-pointer text-black'
            />

            <RiArrowDropDownLine
                size={30}
                className='cursor-pointer text-black'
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

            <nav className='mt-3 flex flex-col gap-5 p-4'>
                <NavLink 
                    to='/admin-dashboard'
                    className='flex items-center justify-between cursor-pointer'
                >
                    <p className='text-xl'>
                        Dashboard
                    </p>

                    <IoCreate
                        size={30}
                        className='text-black'
                    />  
                </NavLink>

                <NavLink 
                    to='/add-teacher'
                    className='flex items-center justify-between cursor-pointer'
                >
                    <p className='text-xl'>
                        Teacher
                    </p>

                    <IoCreate
                        size={30}
                        className='text-black'
                    />  
                </NavLink>

                <NavLink 
                    to='/add-parent'
                    className='flex items-center justify-between cursor-pointer'
                >
                    <p className='text-xl'>
                        Parents
                    </p>

                    <RiArrowDropDownLine
                        size={30}
                        className='text-black'
                    />  
                        
                </NavLink>

                <NavLink 
                    to='/add-student'
                    className='flex items-center justify-between cursor-pointer'
                >
                    <p className='text-xl'>
                        Students
                    </p>

                    <RiArrowDropDownLine
                        size={30}
                        className='text-black'
                    />  
                        
                </NavLink>

                <NavLink 
                    to='/add-classes'
                    className='flex items-center justify-between cursor-pointer'
                >
                    <p className='text-xl'>
                        Classes
                    </p>

                    <RiArrowDropDownLine
                        size={30}
                        className='text-black'
                    />  
                        
                </NavLink>
            </nav>

        </div>
    </div>
  )
}

export default Sidebar
