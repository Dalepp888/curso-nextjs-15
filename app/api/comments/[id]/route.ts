export async function GET(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
    const { id } = await context.params
  const res = await fetch(`http://localhost:3001/items/${id}`, {
    headers: {
      "Content-Type": "application/json"
    },
  });

  if (!res.ok) {
    return Response.json({ error: "No encontrado" }, { status: 404 });
  }

  const item = await res.json();
  return Response.json(item);
}
