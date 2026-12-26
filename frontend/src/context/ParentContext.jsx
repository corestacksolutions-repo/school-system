import { createContext, useState } from "react"

export const ParentContext = createContext()

const ParentContextProvider = (props) => {

    const [parentToken, setParentToken] = useState(localStorage.getItem('parentToken') ? localStorage.getItem('parentToken') : '')


    const [child, setChild] = useState([])

    const value = {
        child,
        setChild,
        parentToken,
        setParentToken
    }

  return (
    <ParentContext.Provider value={value}>
        {props.children}
    </ParentContext.Provider>
  )
}

export default ParentContextProvider
