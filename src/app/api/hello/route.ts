export async function POST(request: Request, { params }: { params: Promise<{ name: string }> }) {
  //get name data from request POST body
  const { name } = await request.json();
  const userName = name || "Guest";
  return new Response(`Hello, ${userName}!`);
}
