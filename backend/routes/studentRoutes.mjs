import { Router } from "express";
import { studentLogIn } from "../controllers/studentController.mjs";

const studentRoute = Router()

studentRoute.post('/login',
    studentLogIn
)





export default studentRoute;