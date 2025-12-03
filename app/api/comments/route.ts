export async function GET() {
  const res = await fetch('http://localhost:3001/items', {
    headers: {
      "Content-Type": "application/json"
    },
  })
  const comments = await res.json()

  return Response.json(comments)
}

export async function POST(request: Request) {
  const body = await request.json();
  await fetch('http://localhost:3001/items', {
    headers: {
      'Content-Type': 'application/json'
    },
    method: 'POST',
    body: JSON.stringify(body)
  })
  return Response.json({ ok: true, metodo: "POST", body });
}