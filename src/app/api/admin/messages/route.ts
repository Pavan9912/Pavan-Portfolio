import { NextRequest, NextResponse } from "next/server";
import { getSubmissions, deleteSubmission } from "@/lib/db";

// Helper function to check if user is authenticated
function isAuthenticated(req: NextRequest) {
  const session = req.cookies.get("admin_session");
  return session?.value === "authenticated_token";
}

export async function GET(req: NextRequest) {
  try {
    if (!isAuthenticated(req)) {
      return NextResponse.json({ error: "Unauthorized access. Session expired or missing." }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const searchQuery = searchParams.get("search")?.toLowerCase() || "";

    let submissions = await getSubmissions();

    if (searchQuery) {
      submissions = submissions.filter(
        (sub) =>
          sub.name.toLowerCase().includes(searchQuery) ||
          sub.email.toLowerCase().includes(searchQuery) ||
          sub.subject.toLowerCase().includes(searchQuery) ||
          sub.message.toLowerCase().includes(searchQuery) ||
          (sub.phone && sub.phone.includes(searchQuery))
      );
    }

    return NextResponse.json({ success: true, data: submissions });

  } catch (err: any) {
    return NextResponse.json({ error: "Failed to retrieve messages." }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    if (!isAuthenticated(req)) {
      return NextResponse.json({ error: "Unauthorized access." }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const idStr = searchParams.get("id");

    if (!idStr) {
      return NextResponse.json({ error: "Message ID is required." }, { status: 400 });
    }

    const id = parseInt(idStr);
    const deleted = await deleteSubmission(id);

    if (deleted) {
      return NextResponse.json({ success: true, message: "Message deleted successfully." });
    }

    return NextResponse.json({ error: "Message not found." }, { status: 404 });

  } catch (err: any) {
    return NextResponse.json({ error: "Failed to delete message." }, { status: 500 });
  }
}
