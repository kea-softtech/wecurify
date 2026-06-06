/* eslint-disable @typescript-eslint/no-explicit-any */
// import { NextResponse } from "next/server";
// import bcrypt from "bcrypt";
// import jwt from "jsonwebtoken";
// import { prisma } from "@/src/lib/dbconnection";

// export async function POST(req: Request) {
//   try {
//     const { mobile, mpin } = await req.json();

//     // Find doctor
//     const doctor = await prisma.doctors.findUnique({ where: { mobile } });
//     if (!doctor) {
//       return NextResponse.json(
//         { success: false, error: "Doctor not found" },
//         { status: 401 }
//       );
//     }

//     // Compare MPIN
//     const isMatch = await bcrypt.compare(mpin, doctor.mpin);
//     if (!isMatch) {
//       return NextResponse.json(
//         { success: false, error: "Invalid credentials" },
//         { status: 401 }
//       );
//     }

//     // Create JWT
//     const token = jwt.sign(
//       { id: doctor.id, mobile: doctor.mobile },
//       process.env.JWT_SECRET!,
//       { expiresIn: "7d" }
//     );

//     const { mpin: _, ...safeDoctor } = doctor;

//     const response = NextResponse.json({ success: true, doctor: safeDoctor });
//     response.headers.set(
//       "Set-Cookie",
//       `token=${token}; HttpOnly; Path=/; SameSite=Strict; Max-Age=604800`
//     );

//     return response;
//   // eslint-disable-next-line @typescript-eslint/no-unused-vars
//   } catch (error) {
//     return NextResponse.json(
//       { success: false, error: "Signin failed" },
//       { status: 500 }
//     );
//   }
// }
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { prisma } from "@/src/lib/dbconnection";

export async function POST(req: NextRequest) {
  try {
    // Get data from frontend
    const { mobile, mpin, role } = await req.json();

    // Check if doctor exists
    if (role === "patient") {
      const p = await prisma.patient.findUnique({ where: { mobile } });
      if (!p) {
        return NextResponse.json(
          {
            success: false,
            error: "Doctor not found",
          },
          { status: 404 },
        );
      }
      // const pmpin = await bcrypt.compare(mpin, p);
      // if (!pmpin) {
      //   return NextResponse.json(
      //     {
      //       success: false,
      //       error: "Invalid MPIN",
      //     },
      //     { status: 401 },
      //   );
      // }
      const secret = process.env.JWT_SECRET;

      if (!secret) {
        throw new Error("JWT_SECRET is missing");
      }

      // Create JWT token
      const token = jwt.sign(
        {
          id: p.id,
          mobile: p.mobile,
        },
        secret,
        {
          expiresIn: "7d",
        },
      );

      // Create response
      const response = NextResponse.json(
        {
          success: true,
          message: "Login successful",
          patient: {
            id: p.id,
            mobile: p.mobile,
          },
        },
        { status: 200 },
      );

      // Store token in HttpOnly cookie
      response.cookies.set("token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        path: "/",
        maxAge: 60 * 60 * 24 * 7, // 7 days
      });

      return response;
    }

    const doctor = await prisma.doctors.findUnique({
      where: {
        mobile,
      },
    });

    // Doctor not found
    if (!doctor) {
      return NextResponse.json(
        {
          success: false,
          error: "Doctor not found",
        },
        { status: 404 },
      );
    }

    // Compare MPIN
    const isMatch = await bcrypt.compare(mpin, doctor.mpin);

    // Invalid MPIN
    if (!isMatch) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid MPIN",
        },
        { status: 401 },
      );
    }

    // Check JWT secret
    const secret = process.env.JWT_SECRET;

    if (!secret) {
      throw new Error("JWT_SECRET is missing");
    }

    // Create JWT token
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

    // Create response
    const response = NextResponse.json(
      {
        success: true,
        message: "Login successful",
        doctor: {
          id: doctor.id,
          mobile: doctor.mobile,
          role: doctor.role,
        },
      },
      { status: 200 },
    );

    // Store token in HttpOnly cookie
    response.cookies.set("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });

    return response;
  } catch (error) {
    console.log("LOGIN ERROR =====>", error);

    return NextResponse.json(
      {
        success: false,
        error: "Login failed",
      },
      { status: 500 },
    );
  }
}
