// import validator from 'validator'
// import bcrypt from 'bcrypt'
// import { v2 as cloudinary } from 'cloudinary'
// import doctorModel from '../models/doctorsModel.mjs'
import jwt from 'jsonwebtoken'
// import upload from '../middlewares/multer.mjs'
// import appointmentModel from '../models/appointmentModel.mjs'
// import userModel from '../models/userModel.mjs'






const adminLogin = async (req, res) => {
    try {
        console.log(req.body)
        console.log(`Login endpoint hit`)
        const {
            email,
            password
        } = req.body

        if (email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD ) {
            const token = jwt.sign(email + password, process.env.JWT_SECRET_KEY)

            return res.json({
                success: true,
                token
            })
        }else{
            return res.json({
                success: false,
                message: "Invalid credential. Try again"
            })
        }
    } catch (error) {
        res.json({
            success: false,
            message: error.message
        })
    }
}


export {adminLogin}