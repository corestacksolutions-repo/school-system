
import jwt from 'jsonwebtoken'

const authParent = (req, res, next) => {
    try {
        const {
            parenttoken
        } = req.headers

        if (!parenttoken) {
            return res.json({
                success: false,
                msg: `Not authorized, Login again`
            })
        }

        const decodedToken = jwt.verify(parenttoken, process.env.JWT_SECRET_KEY)
        console.log(`logging decoded token from authUser middleware: `, decodedToken)

        console.log(`logging user id from the authUser middleware: `, decodedToken.id)
        const { id } = decodedToken
        console.log(`logging destructured user id from the authUser middleware: `, id)

        req.parentId = id
        console.log(`logging user id from the authUser middleware: `, req.parentId)

        next()
    } catch (error) {
        return res.json({
            success: false,
            msg: error.message
        })
    }    
}

export default authParent