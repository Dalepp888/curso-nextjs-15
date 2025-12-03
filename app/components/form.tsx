"use client"
import { SyntheticEvent, useContext } from "react"
import { StateContext } from "../context/context"
import Loading from "../loading"

export default function Form() {

    const { form } = useContext(StateContext)

    const submit = (e: SyntheticEvent) => {
        e.preventDefault()
        const formData = {
            name: e.target.name.value,
            comment: e.target.comment.value
        }

        fetch('/api/comments', {
            method: 'POST',
            body: JSON.stringify(formData)
        })
    }

    return (
        <div>
            <form action="" onSubmit={submit}>
                <label>
                    <h1>Tu nombre</h1>
                </label>
                <input type="text" name="name" className="bg-white text-black" />

                <label>
                    <h1>Deja un comentario</h1>
                </label>
                <textarea name="comment" id="" className="bg-white text-black"></textarea>

                <input type="submit" />
            </form>
            <div>
                {form ? (
                    form.map((comm) => (
                        <div key={comm.id}>
                            <h1>{comm.name}</h1>
                            <p>{comm.comment}</p>
                        </div>
                    ))
                ) : (
                    <Loading/>
                )}
            </div>
        </div>
    )
}