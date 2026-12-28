import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'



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




export { teacherLogIn }