import { Router } from "express";
import { teacherLogIn } from "../controllers/teacherController.mjs";

const teacherRoute = Router()

teacherRoute.post('/login',
    teacherLogIn
)





export default teacherRoute;