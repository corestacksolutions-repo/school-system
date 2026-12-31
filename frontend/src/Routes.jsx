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

import TDashboard from './pages/Teacher/Dashboard';
import TProfile from './pages/Teacher/Profile'
import SDashboard from './pages/student/Dashboard';
import PDashboard from './pages/parent/Dashboard';
import PProfile from './pages/parent/Profile'
import SProfile from './pages/student/Profile'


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
            {
                path: "/teacher-dashboard",
                Component: TDashboard
            },{
                path: '/teacher-profile',
                Component: TProfile
            }
        ]

    },

    {
        Component: ParentRoutesLayout,
        children: [
            {
                path: "/parent-dashboard",
                Component: PDashboard
            },
            {
                path: '/parent-profile',
                Component: PProfile
            }
        ]

    },

    {
        Component: StudentRoutesLayout,
        children: [
             {
                path: "/student-dashboard",
                Component: SDashboard
             },
            {
                path: '/student-profile',
                Component: SProfile
            }
        ]

    },

    {path: '*', Component: NoPageFound},

    {
        path: 'login',
        Component: Login
    },
  
    
])

export default router;