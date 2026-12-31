import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'


import parentModel from "../models/parentModel.mjs";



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

const getParentProfile = async (req, res) => {
    try {
        
        console.log(`The get parent profile endpoint hit`)

        const {
            parentId: _id
        } = req

        console.log(`The parentID: `, _id)

        const parentProfile = await parentModel.findById(_id).select('-hashedPassword')
        console.log(parentProfile)



        res.json({
            success: true,
            parentProfile
        })

    } catch (error) {
        return res.json({
            success: false,
            message: error.message
        })
    }
}

const updateParentProfile = async (req, res) => {
    try {

        console.log(`Parent update endpoint hit`)

        const {
            parentId: _id
        } = req

        const {
            phone,
            district,
            traditionalAuthority,
            village
        } = req.body

        await parentModel.findByIdAndUpdate(_id, {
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




export { parentLogIn, getParentProfile, updateParentProfile }