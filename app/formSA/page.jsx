"use client"
import { createProduct } from "../actions/product-actions"
import { toast } from "sonner"

export default function FormSA() {

    return (
        <div className="flex justify-center items-center h-screen">
            <form action={async formData => {
                const form = await createProduct(formData)
                console.log(form)
                toast.success("Product created")
            }}>
                <input
                    type="text"
                    placeholder="name"
                    className="border border-gray-300 rounded-md p-2 block mb-2"
                    name="name"
                />
                <input
                    type="text"
                    placeholder="price"
                    className="border border-gray-300 rounded-md p-2 block"
                    name="price"
                />
                <input
                    type="submit"
                    className="bg-blue-500 text-white p-2 rounded-md mt-2 block w-full"
                />
            </form>
            {state && <p>Creado: {state.name}</p>}
        </div>
    )
}