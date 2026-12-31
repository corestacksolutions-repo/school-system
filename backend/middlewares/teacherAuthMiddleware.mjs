
import jwt from 'jsonwebtoken'

const authTeacher = (req, res, next) => {
    try {
        const {
            teachertoken
        } = req.headers

        if (!teachertoken) {
            return res.json({
                success: false,
                msg: `Not authorized, Login again`
            })
        }

        const decodedToken = jwt.verify(teachertoken, process.env.JWT_SECRET_KEY)
        console.log(`logging decoded token from authUser middleware: `, decodedToken)

        console.log(`logging user id from the authUser middleware: `, decodedToken.id)
        const { id } = decodedToken
        console.log(`logging destructured user id from the authUser middleware: `, id)

        req.teacherId = id
        console.log(`logging user id from the authUser middleware: `, req.teacherId)

        next()
    } catch (error) {
        return res.json({
            success: false,
            msg: error.message
        })
    }    
}

export default authTeacher