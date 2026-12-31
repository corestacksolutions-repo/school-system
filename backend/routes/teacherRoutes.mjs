import { Router } from "express";
import { getTeacherProfile, teacherLogIn, updateTeacherProfile } from "../controllers/teacherController.mjs";
import authTeacher from "../middlewares/teacherAuthMiddleware.mjs";

const teacherRoute = Router()

teacherRoute.post('/login',
    teacherLogIn
)

teacherRoute.get('/get-profile', 
    authTeacher, 
    getTeacherProfile
)

teacherRoute.post('/update-profile', 
    authTeacher, 
    updateTeacherProfile
)







export default teacherRoute;