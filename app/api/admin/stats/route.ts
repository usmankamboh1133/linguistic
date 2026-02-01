import { NextResponse } from "next/server";
import { getServerSession } from "@/lib/auth";
import connectDB from "@/lib/db";
import { Course } from "@/models/Course";
import { Root } from "@/models/Root";
import { User } from "@/models/User";
import { Lesson } from "@/models/Lesson";

export async function GET() {
    try {
        const session = await getServerSession();
        if (!session || !session.user || (session.user as any).role !== "admin") {
            return NextResponse.json({ error: "Forbidden" }, { status: 403 });
        }

        await connectDB();

        const coursesCount = await Course.countDocuments();
        const rootsCount = await Root.countDocuments();
        const usersCount = await User.countDocuments();
        const lessonsCount = await Lesson.countDocuments();

        const courses = await Course.find().lean();
        const roots = await Root.find().limit(10).lean();

        return NextResponse.json({
            stats: {
                courses: coursesCount,
                roots: rootsCount,
                users: usersCount,
                lessons: lessonsCount
            },
            courses,
            roots
        });
    } catch (error) {
        console.error("Admin stats fetch failed", error);
        return NextResponse.json({ error: "Failed to fetch admin stats" }, { status: 500 });
    }
}
