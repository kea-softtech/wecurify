import { NextRequest, NextResponse } from "next/server";

import ImageKit from "imagekit";
import { prisma } from "@/src/lib/dbconnection";

const allowedEntities = ["CLINIC"] as const;
const imagekit = new ImageKit({
  publicKey: process.env.NEXT_PUBLIC_IMAGEKIT_PUBLIC_KEY!,
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY!,
  urlEndpoint: process.env.NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT!,
});
export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();

    const file = formData.get("file") as File;
    const entityType = formData.get("entityType") as string;
    const entityId = formData.get("entityId") as string;
    const docType = formData.get("docType") as string;
    const folder = formData.get("folder") as string;

    if (!file || !entityType || !entityId || !docType || !folder) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 },
      );
    }

    if (!allowedEntities.includes(entityType as any)) {
      return NextResponse.json(
        { error: "Invalid entityType" },
        { status: 400 },
      );
    }

    const imagekit = new ImageKit({
      publicKey: process.env.NEXT_PUBLIC_IMAGEKIT_PUBLIC_KEY!,
      privateKey: process.env.IMAGEKIT_PRIVATE_KEY!,
      urlEndpoint: process.env.NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT!,
    });

    const arrayBuffer = await file.arrayBuffer();
    const base64 = Buffer.from(arrayBuffer).toString("base64");

    const uploadResult = await imagekit.upload({
      file: `data:${file.type};base64,${base64}`,
      fileName: file.name,
      folder,
    });

    //  FK mapping
    const data: any = {
      entityType,
      docType,
      fileId: uploadResult.fileId,
      fileUrl: uploadResult.url,
      fileName: file.name,
    };

    if (entityType === "CLINIC") data.clinicId = entityId;
    // if (entityType === "VEHICLE") data.vehicleId = entityId;
    // if (entityType === "DRIVER") data.driverId = entityId;
    // if (entityType === "ACCOMMODATION") data.accommodationId = entityId;
    // if (entityType === "PACKAGE") data.packageId = entityId;
    // if (entityType === "CONSULTATION") data.consultationId = entityId;

    const createdDoc = await prisma.document.create({ data });

    return NextResponse.json(createdDoc);
    return;
  } catch (error: any) {
    console.error(error);
    return NextResponse.json(
      { error: error.message || "Upload failed" },
      { status: 500 },
    );
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { fileId, entityType, fileUrl } = await req.json();
    //  console.log(first)
    if (!fileId || !entityType || !fileUrl) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 },
      );
    }

    if (!allowedEntities.includes(entityType as any)) {
      return NextResponse.json(
        { error: `Invalid entityType: ${entityType}` },
        { status: 400 },
      );
    }

    const imagekit = new ImageKit({
      publicKey: process.env.NEXT_PUBLIC_IMAGEKIT_PUBLIC_KEY!,
      privateKey: process.env.IMAGEKIT_PRIVATE_KEY!,
      urlEndpoint: process.env.NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT!,
    });

    // Delete from ImageKit
    await imagekit.deleteFile(fileId);
    await imagekit.purgeCache(fileUrl);
    // Delete from database
    const prismaModelsMap: Record<string, any> = {
      clinic: prisma.document,
      // vehicle: prisma.document,
      // driver: prisma.document,
      // accommodation: prisma.document,
      // package: prisma.document,
      // consultation: prisma.document,
    };
    const normalizedEntityType = entityType.toLowerCase();

    const prismaModel = prismaModelsMap[normalizedEntityType];

    if (!prismaModel) {
      return NextResponse.json(
        { error: `Invalid entityType: ${entityType}` },
        { status: 400 },
      );
    }

    const deleted = await prismaModel.deleteMany({
      where: { fileId },
    });

    console.log("Deleted count:", deleted);
    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("Delete document error:", error);
    return NextResponse.json(
      { error: error.message || "Delete failed" },
      { status: 500 },
    );
  }
}
