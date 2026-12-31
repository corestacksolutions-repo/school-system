
import jwt from 'jsonwebtoken'

const authStudent = (req, res, next) => {
    try {
        const {
            studenttoken
        } = req.headers

        if (!studenttoken) {
            return res.json({
                success: false,
                msg: `Not authorized, Login again`
            })
        }

        const decodedToken = jwt.verify(studenttoken, process.env.JWT_SECRET_KEY)
        console.log(`logging decoded token from authUser middleware: `, decodedToken)

        console.log(`logging user id from the authUser middleware: `, decodedToken.id)
        const { id } = decodedToken
        console.log(`logging destructured user id from the authUser middleware: `, id)

        req.studentId = id
        console.log(`logging user id from the authUser middleware: `, req.studentId)

        next()
    } catch (error) {
        return res.json({
            success: false,
            msg: error.message
        })
    }    
}

export default authStudent