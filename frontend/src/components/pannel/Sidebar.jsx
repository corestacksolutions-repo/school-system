
import { useContext, useState } from "react";
import { NavLink } from "react-router-dom";
import {
    TbLayoutSidebarLeftExpand,
    TbLayoutSidebarLeftCollapseFilled
} from "react-icons/tb";
import { IoCreate } from "react-icons/io5";
import { RiArrowDropDownLine } from "react-icons/ri";

import {
    GraduationCap,
    IdCard,
    ShieldCheck,
    LayoutDashboard,
    Users,
    UserRound,
    BookOpen,
    School,
    ClipboardList,
    UserCircle
} from "lucide-react";

import { AdminContext } from "../../context/AdminContext";
import { TeacherContext } from "../../context/TeacherContext";
import { ParentContext } from "../../context/ParentContext";
import { StudentContext } from "../../context/StudentContext";

import profileImage from "../../assets/images/campus-life/chisomo-banda.jpg";
import { useEffect } from "react";


const Sidebar = () => {

    const { adminToken } = useContext(AdminContext);
const {
        teacherToken,
        teacherData,
        getTeacherProfile,
    } = useContext(TeacherContext);
const {
        parentToken,
        parentData,
        getParentProfile
    } = useContext(ParentContext);
const {
        studentToken,
        studentData,
        getStudentProfile
    } = useContext(StudentContext);
    const [sideNav, setSideNav] = useState(false);

    // Determine the logged-in user
    const userType = adminToken
        ? "admin"
        : teacherToken
        ? "teacher"
        : parentToken
        ? "parent"
        : studentToken
        ? "student"
        : null;

    // Fetch teacher profile
        useEffect(() => {
            if (teacherToken) {
                getTeacherProfile();
            }
        }, [teacherToken]);

// Fetch teacher profile
        useEffect(() => {
            if (parentToken) {
                getParentProfile();
            }
        }, [parentToken]);

        // Fetch teacher profile
                    useEffect(() => {
                        if (studentToken) {
                            getStudentProfile();
                        }
                    }, [studentToken]);


    // Navigation links for each user
    const navigation = {

        admin: [
            {
                name: "Dashboard",
                path: "/admin-dashboard",
                icon: LayoutDashboard
            },
            {
                name: "Teachers",
                path: "/teachers",
                icon: Users
            },
            {
                name: "Parents",
                path: "/parents",
                icon: UserRound
            },
            {
                name: "Students",
                path: "/students",
                icon: GraduationCap
            },
            {
                name: "Classes",
                path: "/classes",
                icon: School
            }
        ],

        teacher: [
            {
                name: "Dashboard",
                path: "/teacher-dashboard",
                icon: LayoutDashboard
            },
            {
                name: "My Classes",
                path: "/teacher-classes",
                icon: School
            },
            {
                name: "Students",
                path: "/teacher-students",
                icon: Users
            },
            {
                name: "Profile",
                path: "/teacher-profile",
                icon: UserCircle
            }
        ],

        parent: [
            {
                name: "Dashboard",
                path: "/parent-dashboard",
                icon: LayoutDashboard
            },
            {
                name: "My Children",
                path: "/parent-children",
                icon: Users
            },
            {
                name: "Profile",
                path: "/parent-profile",
                icon: UserCircle
            }
        ],

        student: [
            {
                name: "Dashboard",
                path: "/student-dashboard",
                icon: LayoutDashboard
            },
            {
                name: "My Subjects",
                path: "/student-subjects",
                icon: BookOpen
            },
            {
                name: "My Performance",
                path: "/student-performance",
                icon: ClipboardList
            },
            {
                name: "Profile",
                path: "/student-profile",
                icon: UserCircle
            }
        ]
    };


    const userNavigation = userType
        ? navigation[userType]
        : [];


    const userDetails = {
        admin: {
            name: "Administrator",
            identifier: "Admin Account",
            badge: "System Administrator"
        },
        teacher: {
            name: `${teacherData.name}`,
            identifier: `${teacherData.teacherUID}`,
            badge: "Verified Faculty"
        },
        parent: {
            name: `${parentData.name}`,
            identifier: `${parentData.parentUID}`,
            badge: "Registered Parent"
        },
        student: {
            name: `${studentData.name}`,
            identifier: `${studentData.studentUID}`,
            badge: "Registered Student"
        }
    };

    const currentUser = userType ? userDetails[userType] : null;


    return (
        <div className="min-h-screen sticky top-0 bg-blue-950 text-white flex flex-col px-2">

            {/* Collapsed sidebar controls */}
            {!sideNav && (
                <div className="flex flex-col gap-5 items-end">

                    <TbLayoutSidebarLeftExpand
                        size={30}
                        className="cursor-pointer"
                        onClick={() => setSideNav(true)}
                    />

                    <IoCreate
                        size={30}
                        className="cursor-pointer"
                    />

                    <RiArrowDropDownLine
                        size={30}
                        className="cursor-pointer"
                    />

                </div>
            )}


            {/* Expanded sidebar */}
            {sideNav && (

                <div className="w-[250px] z-50 flex flex-col">

                    <div className="flex justify-end">

                        <TbLayoutSidebarLeftCollapseFilled
                            size={30}
                            className="cursor-pointer text-white"
                            onClick={() => setSideNav(false)}
                        />

                    </div>


                    {/* User profile section */}
                    {currentUser && (

                        <div className="px-6 pt-8 pb-6 flex flex-col items-center text-center border-b border-blue-900">

                            <div className="w-28 h-28 rounded-full border-4 border-white/90 bg-blue-900 overflow-hidden flex items-center justify-center shadow-md mb-4">

                                {userType === "teacher" ? (

                                    <img
                                        src={teacherData.profileimage}
                                        alt={currentUser.name}
                                        className="w-full h-full object-cover"
                                    />

                                ) :
                                userType === "parent" ? (

                                    <img
                                        src={parentData.profileimage}
                                        alt={currentUser.name}
                                        className="w-full h-full object-cover"
                                    />

                                ) :
                                userType === "student" ? (

                                    <img
                                        src={studentData.profileimage}
                                        alt={currentUser.name}
                                        className="w-full h-full object-cover"
                                    />

                                ) :
                                (

                                    <GraduationCap className="w-12 h-12 text-blue-200" />

                                )}

                            </div>


                            <h1 className="text-lg font-bold tracking-tight text-white">
                                {currentUser.name}
                            </h1>

                            <p className="text-xs text-blue-200 mt-1">
                                {currentUser.identifier}
                            </p>

                            <span className="mt-3 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-yellow-700 text-white">

                                <ShieldCheck className="w-3 h-3" />

                                {currentUser.badge}

                            </span>

                        </div>

                    )}


                    {/* Dynamic navigation */}
                    <nav className="mt-3 flex flex-col gap-2 p-4 text-white">

                        {userNavigation.map((item) => {

                            const Icon = item.icon;

                            return (

                                <NavLink
                                    key={item.path}
                                    to={item.path}
                                    className={({ isActive }) =>
                                        `w-full flex items-center gap-3 px-3.5 py-2 rounded-md text-sm font-medium transition-colors ${
                                            isActive
                                                ? "bg-blue-800 text-white border-l-4 border-yellow-700"
                                                : "text-blue-100 hover:bg-blue-900/70 hover:text-white border-l-4 border-transparent"
                                        }`
                                    }
                                >

                                    <Icon size={24} />

                                    <span>{item.name}</span>

                                </NavLink>

                            );

                        })}

                    </nav>


                    {/* Footer */}
                    <div className="p-4 border-t border-blue-900 space-y-2">

                        <button
                            type="button"
                            className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-md border border-blue-700 text-xs font-semibold text-blue-100 hover:bg-blue-900 transition-colors"
                        >

                            <IdCard className="w-3.5 h-3.5 text-yellow-500" />

                            View National ID

                        </button>

                        <p className="text-[11px] text-blue-300 text-center">
                            Lunta School Management System
                        </p>

                    </div>

                </div>

            )}

        </div>
    );
};

export default Sidebar;
