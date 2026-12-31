import { Router } from "express";
import { getParentProfile, parentLogIn, updateParentProfile } from "../controllers/parentController.mjs";
import authTeacher from "../middlewares/teacherAuthMiddleware.mjs";
import authParent from "../middlewares/parentAuthMiddleware.mjs";

const parentRoute = Router()

parentRoute.post('/login',
    parentLogIn
)

parentRoute.get('/get-profile', 
    authParent, 
    getParentProfile
)

parentRoute.post('/update-profile', 
    authParent, 
    updateParentProfile
)





export default parentRoute;