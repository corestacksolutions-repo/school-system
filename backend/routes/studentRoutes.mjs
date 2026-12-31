import { Router } from "express";
import { getStudentProfile, studentLogIn, updateStudentProfile } from "../controllers/studentController.mjs";
import authStudent from "../middlewares/studentAuthMiddleware.mjs";

const studentRoute = Router()

studentRoute.post('/login',
    studentLogIn
)

studentRoute.get('/get-profile', 
    authStudent, 
    getStudentProfile
)

studentRoute.post('/update-profile', 
    authStudent, 
    updateStudentProfile
)




export default studentRoute;