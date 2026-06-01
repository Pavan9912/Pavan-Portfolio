import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { password } = await req.json();
    const expectedPassword = process.env.ADMIN_PASSWORD || "admin123";

    if (password === expectedPassword) {
      const response = NextResponse.json({ success: true, message: "Logged in successfully." });
      
      // Set an HTTP-only cookie for session tracking
      response.cookies.set("admin_session", "authenticated_token", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 3600 * 2, // 2 hours
        path: "/",
      });

      return response;
    }

    return NextResponse.json({ error: "Invalid password credentials." }, { status: 401 });

  } catch (err: any) {
    return NextResponse.json({ error: "Internal server error." }, { status: 500 });
  }
}
