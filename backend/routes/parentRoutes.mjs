import { Router } from "express";
import { parentLogIn } from "../controllers/parentController.mjs";

const parentRoute = Router()

parentRoute.post('/login',
    parentLogIn
)





export default parentRoute;