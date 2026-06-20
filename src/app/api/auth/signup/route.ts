/* eslint-disable @typescript-eslint/no-explicit-any */
import { prisma } from "@/src/lib/dbconnection";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { NextResponse } from "next/server";

// export async function POST(req: Request) {
//   try {
//     const { mobile, mpin } = await req.json();

//     // Check if doctor already exists
//     const existingDoctor = await prisma.doctors.findUnique({
//       where: { mobile },
//     });
//     if (existingDoctor) {
//       return NextResponse.json(
//         { success: false, error: "Doctor already registered" },
//         { status: 400 },
//       );
//     }

//     // Hash MPIN
//     const hashedMpin = await bcrypt.hash(mpin, 10);

//     // Create doctor
//     const doctor = await prisma.doctors.create({
//       data: {
//         mobile,
//         mpin: hashedMpin,
//       },
//     });

//     // Create JWT
//     const token = jwt.sign(
//       { id: doctor.id, mobile: doctor.mobile },
//       process.env.JWT_SECRET!,
//       { expiresIn: "7d" },
//     );

//     const response = NextResponse.json(
//       {
//         success: true,
//         doctor,
//       },
//       { status: 201 },
//     );

//     response.cookies.set("token", token, {
//       httpOnly: true,
//       secure: process.env.NODE_ENV === "production",
//       sameSite: "strict",
//       path: "/",
//       maxAge: 60 * 60 * 24 * 7,
//     });

//     return response;
//     // eslint-disable-next-line @typescript-eslint/no-explicit-any
//   } catch (error: any) {
//     console.log("ACTUAL SIGNUP ERROR =====>", error);

//     return NextResponse.json(
//       {
//         success: false,
//         error: error.message || "Signup failed",
//       },
//       { status: 500 },
//     );
//   }
// }

export async function POST(req: Request) {
  try {
    const { mobile, mpin, parentDoctorId } = await req.json();
    // Check existing doctor
    console.log(
      "Received signup request for mobile:",
      mobile,
      mpin,
      parentDoctorId,
    );
    const existingDoctor = await prisma.doctors.findUnique({
      where: { mobile },
    });

    if (existingDoctor) {
      return NextResponse.json(
        {
          success: false,
          error: "Doctor already registered",
        },
        { status: 400 },
      );
    }

    // Hash MPIN
    const hashedMpin = await bcrypt.hash(mpin, 10);

    // Create doctor
    const doctor = await prisma.doctors.create({
      data: {
        mobile,
        mpin: hashedMpin,
        parentDoctorId: parentDoctorId || null,
      },
    });

    // JWT Secret
    const secret = process.env.JWT_SECRET;

    if (!secret) {
      throw new Error("JWT_SECRET missing");
    }

    const token = jwt.sign(
      {
        id: doctor.id,
        mobile: doctor.mobile,
        role: doctor.role,
      },
      secret,
      {
        expiresIn: "7d",
      },
    );

    // Response
    const response = NextResponse.json(
      {
        success: true,
        doctor,
      },
      { status: 201 },
    );

    // Store cookie
    response.cookies.set("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return response;
  } catch (error: any) {
    console.log("ACTUAL SIGNUP ERROR =====>", error);

    return NextResponse.json(
      {
        success: false,
        error: error.message || "Signup failed",
      },
      { status: 500 },
    );
  }
}
