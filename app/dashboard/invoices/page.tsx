const wait3second = () => {
    return new Promise((resolve) => setTimeout(resolve, 3000))
}

export default async function Invoices(){
    await wait3second()
    const response = await fetch("https://dogapi.dog/api/v2/facts")
    const data = await response.json()

    throw new Error("ERROR")

    return(
        <div>
            <h1>Invoices</h1>
            <p>{ data.data[0].attributes.body }</p>
        </div>
    )
}