'use client'
import { createContext, ReactNode } from "react"
import { useForm } from "../hooks/useForm"

type Comment = {
    id: string,
    name: string,
    comment: string
}

type StateContextType = {
    form: Comment[]
}

export const StateContext = createContext<StateContextType>({
    form: []
})

export function StateContextProvider({ children }: {children: ReactNode}){

    const {
        form
    } = useForm()

    return(
        <StateContext.Provider value={{
            form
        }}>
            {children}
        </StateContext.Provider>
    )
}