import { createContext } from "react"


export const AppContext = createContext()


const AppContextProvider = (props) => {

    const [userState, setUserState] = ('')


    const value = {
        userState,
        setUserState
    }

  return (
    <AppContext.Provider value={value}>
        {props.children}
    </AppContext.Provider>
  )
}

export default AppContextProvider
