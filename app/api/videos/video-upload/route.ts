import { auth } from "@clerk/nextjs/server";
import { v2 as cloudinary } from "cloudinary";
import { NextRequest, NextResponse } from "next/server";

cloudinary.config({
  cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

interface CloudinaryUploadResult {
  public_id: string;
  bytes: number;
  duration?: number;
}

async function createVideoRecord(data: {
  title: string;
  description: string;
  publicId: string;
  originalSize: string;
  compressed: string;
  duration: string;
}) {
  const databaseUrl = process.env.DATABASE_URL;

  if (!databaseUrl) {
    throw new Error("DATABASE_URL is not configured");
  }

  const { default: postgres } = await import("postgres");
  const sql = postgres(databaseUrl, { prepare: false });

  try {
    const createdAt = new Date();
    const videos = await sql`
      INSERT INTO "Video" (
        "id",
        "title",
        "description",
        "publicId",
        "originalSize",
        "compressed",
        "duration",
        "createdAt",
        "updateAt"
      )
      VALUES (
        ${crypto.randomUUID()},
        ${data.title},
        ${data.description || null},
        ${data.publicId},
        ${data.originalSize},
        ${data.compressed},
        ${data.duration},
        ${createdAt},
        ${createdAt}
      )
      RETURNING *
    `;

    return videos[0];
  } finally {
    await sql.end();
  }
}

export async function POST(request: NextRequest) {
  const { userId } = await auth();

  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    if (
      !process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME ||
      !process.env.CLOUDINARY_API_KEY ||
      !process.env.CLOUDINARY_API_SECRET
    ) {
      return NextResponse.json(
        { error: "Cloudinary credentials not found" },
        { status: 500 },
      );
    }

    const formData = await request.formData();
    const file = formData.get("file") as File | null;
    const title = formData.get("title") as string;
    const description = formData.get("description") as string;
    const originalSize = formData.get("originalSize") as string;

    if (!file) {
      return NextResponse.json({ error: "File not found" }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const result = await new Promise<CloudinaryUploadResult>(
      (resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
          {
            resource_type: "video",
            folder: "video-uploads",
            transformation: [{ quality: "auto", fetch_format: "mp4" }],
          },
          (error, uploadedResult) => {
            if (error) {
              reject(error);
              return;
            }

            if (!uploadedResult) {
              reject(new Error("No upload result returned"));
              return;
            }

            resolve({
              public_id: uploadedResult.public_id,
              bytes: uploadedResult.bytes,
              duration: uploadedResult.duration,
            });
          },
        );

        uploadStream.end(buffer);
      },
    );

    const video = await createVideoRecord({
      title,
      description,
      publicId: result.public_id,
      originalSize,
      compressed: String(result.bytes),
      duration: String(result.duration ?? 0),
    });

    return NextResponse.json(video);
  } catch (error) {
    console.log("Upload video failed", error);
    return NextResponse.json({ error: "Upload video failed" }, { status: 500 });
  }
}
