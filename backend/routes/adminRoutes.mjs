import { Router } from "express";
import { addClass, addParent, addStudent, addTeacher, adminLogin } from "../controllers/adminController.mjs";
import authAdmin from "../middlewares/adminAuthMiddleware.mjs";
import upload from "../middlewares/multer.mjs";

const adminRoute = Router()

adminRoute.post('/login',
    adminLogin
)

adminRoute.post('/add-teacher',
    authAdmin,
    upload.fields([
        { name: "profileimage", maxCount: 1 },
        { name: "idimage", maxCount: 1 }
    ]),
    addTeacher
)

adminRoute.post(
  "/add-parent",
  authAdmin,
  upload.fields([
    { name: "profileimage", maxCount: 1 },
    { name: "idimage", maxCount: 1 },
  ]),
  addParent
);

adminRoute.post(
  "/add-student",
  authAdmin,
  upload.fields([
    { name: "image", maxCount: 1 },
  ]),
  addStudent
);

adminRoute.post(
  "/add-class",
  authAdmin,
  addClass
);



export default adminRoute;