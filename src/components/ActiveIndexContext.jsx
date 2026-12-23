import { useState,createContext, useContext } from "react"

const ActiveIndexContext = createContext()
const UpdateActiveIndex = createContext()

export const useActiveIndex = () => {
    return useContext(ActiveIndexContext)
}

export const useActiveIndexUpdate = () => {
    return useContext(UpdateActiveIndex)
}

export const ActiveIndexProvider = ({children}) => {
  const [activeIndex, setActiveIndex] = useState(0)

  function ToggleActiveIndex (index) {
    setActiveIndex(index)
  }

  return(
    <ActiveIndexContext.Provider value={activeIndex}>
        <UpdateActiveIndex.Provider value={ToggleActiveIndex}>
            {children}
        </UpdateActiveIndex.Provider>
    </ActiveIndexContext.Provider>
  )
}
