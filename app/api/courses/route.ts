import { NextResponse } from "next/server";
import { getServerSession } from "@/lib/auth";
import connectDB from "@/lib/db";
import { Course } from "@/models/Course";

export async function GET() {
    try {
        await connectDB();
        const courses = await Course.find({ published: true }).sort({ order: 1 });
        return NextResponse.json(courses);
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch courses" }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const session = await getServerSession();
        if (!session || (session.user as any).role !== "admin") {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        await connectDB();
        const data = await request.json();

        const course = await Course.create(data);
        return NextResponse.json(course, { status: 201 });
    } catch (error) {
        console.error("Failed to create course", error);
        return NextResponse.json({ error: "Failed to create course" }, { status: 500 });
    }
}
