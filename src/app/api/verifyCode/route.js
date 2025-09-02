export async function POST(request) {
    const { code } = await request.json();

    if (code === "12345") {
        return Response.json({ valid: true, message: "Code is correct" });
    } else {
        return Response.json({ valid: false, message: "Invalid code" }, { status: 400 });
    }
}
