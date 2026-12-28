import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'



const parentLogIn = async (req, res) => {
    try {
        
        console.log(`parent login endpoint hit`)
        

        const {
            email,
            password
        } = req.body

        console.log(email, password)

        const parent = await parentModel.findOne({email})
        console.log(parent)

        if (!parent) {
            return res.json({
                success: false,
                message: `Invalid Credentials`
            })
        }

        const isMatch = await bcrypt.compare(password, parent.hashedPassword)

        if (isMatch) {
            const parentToken = jwt.sign({id:parent._id}, process.env.JWT_SECRET_KEY)
            console.log(`parentToken: `,parentToken)
            return res.json({
                success: true,
                parentToken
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




export { parentLogIn }