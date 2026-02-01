import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import { Quiz } from "@/models/Quiz";

export async function GET() {
    try {
        await connectDB();
        const quizzes = await Quiz.find({ published: true }).sort({ createdAt: -1 }).lean();
        return NextResponse.json(quizzes);
    } catch (error) {
        console.error("Failed to fetch quizzes", error);
        return NextResponse.json({ error: "Failed to fetch quizzes" }, { status: 500 });
    }
}
