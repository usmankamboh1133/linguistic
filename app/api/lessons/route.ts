import { NextResponse } from "next/server";
import { getServerSession } from "@/lib/auth";
import connectDB from "@/lib/db";
import { Lesson } from "@/models/Lesson";

export async function POST(request: Request) {
    try {
        const session = await getServerSession();
        if (!session || (session.user as any).role !== "admin") {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        await connectDB();
        const data = await request.json();

        const lesson = await Lesson.create(data);
        return NextResponse.json(lesson, { status: 201 });
    } catch (error) {
        console.error("Failed to create lesson", error);
        return NextResponse.json({ error: "Failed to create lesson" }, { status: 500 });
    }
}
