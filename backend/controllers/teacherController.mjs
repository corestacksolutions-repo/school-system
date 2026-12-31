import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'


import teacherModel from "../models/teacherModel.mjs";
import authTeacher from '../middlewares/teacherAuthMiddleware.mjs';




const teacherLogIn = async (req, res) => {
    try {
        
        console.log(`teacher login endpoint hit`)
        

        const {
            email,
            password
        } = req.body

        console.log(email, password)

        const teacher = await teacherModel.findOne({email})
        console.log(teacher)

        if (!teacher) {
            return res.json({
                success: false,
                message: `Invalid Credentials`
            })
        }

        const isMatch = await bcrypt.compare(password, teacher.hashedPassword)

        if (isMatch) {
            const teacherToken = jwt.sign({id:teacher._id}, process.env.JWT_SECRET_KEY)
            console.log(`teacherToken: `, teacherToken)
            return res.json({
                success: true,
                teacherToken
            })
        }else {
            return res.json({
                success: false,
                message: `Invalid Credentials`
            })
        }

    } catch (error) {
        return res.json({
            success: false,
            message: error.message
        })
    }
}

const getTeacherProfile = async (req, res) => {
    try {
        
        console.log(`The get teach profile endpoint hit`)

        const {
            teacherId: _id
        } = req

        console.log(`The teacherID: `, _id)

        const teacherProfile = await teacherModel.findById(_id).select('-hashedPassword')
        console.log(teacherProfile)



        res.json({
            success: true,
            teacherProfile
        })

    } catch (error) {
        return res.json({
            success: false,
            message: error.message
        })
    }
}

const updateTeacherProfile = async (req, res) => {
    try {

        console.log(`Teach update endpoint hit`)

        const {
            teacherId: _id
        } = req

        const {
            phone,
            district,
            traditionalAuthority,
            village,
            assignedClasses,
            assignedSubjects
        } = req.body

        // Parse arrays if they arrive as JSON strings
        if (typeof assignedClasses === "string") {
            assignedClasses = JSON.parse(assignedClasses);
        }

        if (typeof assignedSubjects === "string") {
            assignedSubjects = JSON.parse(assignedSubjects);
        }

        await teacherModel.findByIdAndUpdate(_id, {
            phone, 
            district, 
            traditionalAuthority,
            village,
            assignedClasses,
            assignedSubjects
        })

        res.json({
            success: true,
            message: `Profile updated`
        })
    } catch (error) {
        return res.json({
            success: false,
            message: error.message
        })
    }
}




export { teacherLogIn, getTeacherProfile, updateTeacherProfile }