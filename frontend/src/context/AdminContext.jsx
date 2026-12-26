import { createContext, useState } from "react"

export const AdminContext = createContext()

const AdminContextProvider = (props) => {

    const [adminToken, setAdminToken] = useState(localStorage.getItem('adminToken') ? localStorage.getItem('adminToken') : '')

    const [adminData, setAdminData] = useState(false)
    

    const value = {
        adminData,
        setAdminData,
        adminToken,
        setAdminToken
    }

  return (
    <AdminContext.Provider value={value}>
        {props.children}
    </AdminContext.Provider>
  )
}

export default AdminContextProvider
