import {createBrowserRouter} from 'react-router-dom';

import Home from './pages/Home'
import Layout from './layouts/Layout'
import NoPageFound from './pages/NoPageFound';


const router = createBrowserRouter([
    {
        path: '/',
        Component: Layout,
        children: [
            {index: true, Component: Home},
           // {path: '/consultation', Component: ConsultationBooking},
        ]
    },

    {path: '*', Component: NoPageFound},
{/**
    // ✅ Success / Failure routes (outside layout for full-screen UX)
    {
        path: "/booking-success",
        Component: BookingSuccess,
    },
    {
        path: "/booking-failed",
        Component: BookingFailed,
    },
       */}     
    
])

export default router;