import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'



const studentLogIn = async (req, res) => {
    try {
        
        console.log(`student login endpoint hit`)
        

        const {
            email,
            password
        } = req.body

        console.log(email, password)

        const student = awaitstudentModel.findOne({email})
        console.log(student)

        if (student) {
            return res.json({
                success: false,
                message: `Invalid Credentials`
            })
        }

        const isMatch = await bcrypt.compare(password,student.hashedPassword)

        if (isMatch) {
            conststudentToken = jwt.sign({id: student._id}, process.env.JWT_SECRET_KEY)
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




export { studentLogIn }