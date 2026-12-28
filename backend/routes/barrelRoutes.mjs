import { Router } from "express";
import adminRoute from "./adminRoutes.mjs";
import teacherRoute from "./teacherRoutes.mjs";
import parentRoute from "./parentRoutes.mjs";
import studentRoute from "./studentRoutes.mjs";


const barrelRoute = Router()

barrelRoute.use('/admin', adminRoute)

barrelRoute.use('/teacher', teacherRoute)

barrelRoute.use('/parent', parentRoute)

barrelRoute.use('/student', studentRoute)


export default barrelRoute;