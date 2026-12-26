import {createBrowserRouter} from 'react-router-dom';

import Home from './pages/Home'
import Layout from './layouts/Layout'
import NoPageFound from './pages/NoPageFound';
import Login from './pages/Login';
import AdminRoutesLayout from './layouts/AdminRoutesLayout';
import TeacherRoutesLayout from './layouts/TeacherRoutesLayout';
import ParentRoutesLayout from './layouts/ParentRoutesLayout';
import StudentRoutesLayout from './layouts/StudentRoutesLayout';
import Dashboard from './pages/Administrator/Dashboard';
import Classes from './pages/Administrator/Classes';
import Teachers from './pages/Administrator/Teachers';
import Students from './pages/Administrator/Students';
import Parents from './pages/Administrator/Parents';
import AddClass from './pages/Administrator/AddClass';
import AddTeacher from './pages/Administrator/AddTeacher';
import AddStudent from './pages/Administrator/AddStudent';
import AddParent from './pages/Administrator/AddParent';


const router = createBrowserRouter([
    {
        path: '/',
        Component: Layout,
        children: [
            {index: true, Component: Home},
        ]
    },

    {
        
        Component: AdminRoutesLayout,
        children: [
            {
                path: '/admin-dashboard',
                Component: Dashboard
            },
            {
                path: '/classes',
                Component: Classes
            },
            {
                path: '/teachers',
                Component: Teachers
            },
            {
                path: '/students',
                Component: Students
            },
            {
                path: '/parents',
                Component: Parents
            },
            {
                path: '/classes/add-class',
                Component: AddClass
            },
            {
                path: '/teachers/add-teacher',
                Component: AddTeacher
            },
            {
                path: '/students/add-student',
                Component: AddStudent
            },
            {
                path: '/parents/add-parent',
                Component: AddParent
            }
        ]
    },

    {
        Component: TeacherRoutesLayout,
        children: [
            // {
            //     path: "/teacher-dashboard",
            //     Component: DoctorDashboard
            // },
            // {
            //     path: '/teacher-appointments',
            //     Component: DoctorAppointments
            // },
            // {
            //     path: '/teacher-profile',
            //     Component: DoctorProfile
            // }
        ]

    },

    {
        Component: ParentRoutesLayout,
        children: [
            // {
            //     path: "/parent-dashboard",
            //     Component: DoctorDashboard
            // },
            // {
            //     path: '/parent-appointments',
            //     Component: DoctorAppointments
            // },
            // {
            //     path: '/parent-profile',
            //     Component: DoctorProfile
            // }
        ]

    },

    {
        Component: StudentRoutesLayout,
        children: [
            // {
            //     path: "/student-dashboard",
            //     Component: DoctorDashboard
            // },
            // {
            //     path: '/student-appointments',
            //     Component: DoctorAppointments
            // },
            // {
            //     path: '/student-profile',
            //     Component: DoctorProfile
            // }
        ]

    },

    {path: '*', Component: NoPageFound},

    {
        path: 'login',
        Component: Login
    },
  
    
])

export default router;