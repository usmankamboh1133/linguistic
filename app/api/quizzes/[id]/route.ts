import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import { Quiz } from "@/models/Quiz";
import { Question } from "@/models/Question";

export async function GET(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        await connectDB();
        const { id } = await params;

        const quiz = await Quiz.findById(id).lean();
        if (!quiz) {
            return NextResponse.json({ error: "Quiz not found" }, { status: 404 });
        }

        const questions = await Question.find({ quizId: id }).lean();

        return NextResponse.json({
            ...quiz,
            questions
        });
    } catch (error) {
        console.error("Failed to fetch quiz details", error);
        return NextResponse.json({ error: "Failed to fetch quiz" }, { status: 500 });
    }
}
