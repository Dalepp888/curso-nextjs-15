import { useEffect, useState } from "react"

type Comment = {
    id: string,
    name: string,
    comment: string
}

export const useForm = () => {

    const [form, setForm] = useState<Comment[]>([])

    const handleForm = async () => {
            const res = await fetch('/api/comments', {
            method: 'GET'
        })
        const comment = await res.json()
        setForm(comment)
    }

    useEffect(() => {
        handleForm()
    },[])

    return{
        form
    }
}