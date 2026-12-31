import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'


import studentModel from "../models/studentModel.mjs";



const studentLogIn = async (req, res) => {
    try {
        
        console.log(`student login endpoint hit`)
        

        const {
            email,
            password
        } = req.body

        console.log(email, password)

        const student = await studentModel.findOne({email})
        console.log(student)

        if (!student) {
            return res.json({
                success: false,
                message: `Invalid Credentials`
            })
        }

        const isMatch = await bcrypt.compare(password, student.hashedPassword)

        if (isMatch) {
            const studentToken = jwt.sign({id: student._id}, process.env.JWT_SECRET_KEY)
            console.log(`studentToken: `, studentToken)
            return res.json({
                success: true,
                studentToken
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

const getStudentProfile = async (req, res) => {
    try {
        
        console.log(`The get student profile endpoint hit`)

        const {
            studentId: _id
        } = req

        console.log(`The studentID: `, _id)

        const studentProfile = await studentModel.findById(_id).select('-hashedPassword')
        console.log(studentProfile)



        res.json({
            success: true,
            studentProfile
        })

    } catch (error) {
        return res.json({
            success: false,
            message: error.message
        })
    }
}

const updateStudentProfile = async (req, res) => {
    try {

        console.log(`Student update endpoint hit`)

        const {
            studentId: _id
        } = req

        const {
            phone,
            district,
            traditionalAuthority,
            village
        } = req.body

        await studentModel.findByIdAndUpdate(_id, {
            phone, 
            district, 
            traditionalAuthority,
            village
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



export { studentLogIn, getStudentProfile, updateStudentProfile }