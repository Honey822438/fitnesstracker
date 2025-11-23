import { NextResponse } from "next/server";

export async function POST() {
  // If you use cookie/session-based auth, clear the cookie here.
  // Placeholder: return OK for client to treat as successful logout.
  return NextResponse.json({ ok: true });
}
