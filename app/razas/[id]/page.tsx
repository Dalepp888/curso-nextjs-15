
export async function generateMetadata({params}: {params: Promise<{ id: string }>}){
    const { id } = await params
    const response = await fetch(`https://dogapi.dog/api/v2/breeds/${id}`)
    const breed = await response.json()
    return{
        title: `Raza - ${breed.data.attributes.name}`
    }
}

export default async function BreedPage({params}: {params: Promise<{ id: string }>}) {
    const { id } = await params
    const response = await fetch(`https://dogapi.dog/api/v2/breeds/${id}`)
    const breed = await response.json()

    return (
        <div>
            <h1>{breed.data.attributes.name}</h1>
            <p>{breed.data.attributes.description}</p>
        </div>
    )
}