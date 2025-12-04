 'use server'

export const createProduct = async (formData: FormData) => {
        const name = formData.get("name")
        const price = formData.get('price')
        
        if(!name || !price) return

        const newProduct = {
            name,
            price
        }
        return newProduct
    }