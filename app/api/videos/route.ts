import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

type VideoRow = {
  id: string;
  title: string;
  description: string | null;
  publicId: string;
  originalSize: string;
  compressed: string;
  duration: number;
  createdAt: Date;
  updateAt: Date;
};

export async function GET() {
  const { userId } = await auth();

  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const databaseUrl = process.env.DATABASE_URL;

  if (!databaseUrl) {
    return NextResponse.json(
      { error: "DATABASE_URL is not configured" },
      { status: 500 },
    );
  }

  try {
    const { default: postgres } = await import("postgres");
    const sql = postgres(databaseUrl, { prepare: false });

    try {
      const videos = await sql<VideoRow[]>`
        SELECT
          "id",
          "title",
          "description",
          "publicId",
          "originalSize",
          "compressed",
          "duration",
          "createdAt",
          "updateAt"
        FROM "Video"
        ORDER BY "createdAt" DESC
      `;

      return NextResponse.json(videos);
    } finally {
      await sql.end();
    }
  } catch (error) {
    console.error("Fetch videos failed", error);
    return NextResponse.json({ error: "Fetch videos failed" }, { status: 500 });
  }
}
