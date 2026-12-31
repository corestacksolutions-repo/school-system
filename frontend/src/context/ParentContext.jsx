import { createContext, useState } from "react"
import { toast } from "react-toastify"
import axios from "axios"

export const ParentContext = createContext()

const ParentContextProvider = (props) => {

    const [parentToken, setParentToken] = useState(localStorage.getItem('parentToken') ? localStorage.getItem('parentToken') : '')

        const [parentData, setParentData] = useState(false)

        const backendUrl = import.meta.env.VITE_BACKEND_URL

    

    const [child, setChild] = useState([])

        const getParentProfile = async () => {
            try {
                
                const {
                    data
                } = await axios.get(backendUrl+`/api/parent/get-profile`, {
                    headers: {parentToken}
                })
    
                console.log(data)
    
                if (data.success) {
                    setParentData(data.parentProfile)
                    console.log(data.parentProfile)
                }else {
                    toast.error(data.message)
                }
    
            } catch (error) {
                toast.error(error.message)
            }
        }
    

    const value = {
        child,
        setChild,
        parentToken,
        setParentToken,
        parentData,
        setParentData,
        getParentProfile
    }

  return (
    <ParentContext.Provider value={value}>
        {props.children}
    </ParentContext.Provider>
  )
}

export default ParentContextProvider
