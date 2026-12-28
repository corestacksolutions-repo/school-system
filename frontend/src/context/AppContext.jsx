import { createContext, useState } from "react"


export const AppContext = createContext()


const AppContextProvider = (props) => {

    const [userState, setUserState] = useState('Admin')

    const backendUrl = import.meta.env.VITE_BACKEND_URL

    const currency = 'MK'

    const value = {
        userState,
        setUserState,
        currency,
        backendUrl
    }

  return (
    <AppContext.Provider value={value}>
        {props.children}
    </AppContext.Provider>
  )
}

export default AppContextProvider
