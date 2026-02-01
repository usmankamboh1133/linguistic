import { NextResponse } from "next/server";
import { getServerSession } from "@/lib/auth";
import connectDB from "@/lib/db";
import { QuizAttempt } from "@/models/QuizAttempt";
import "@/models/Quiz";
import "@/models/Question";
import "@/models/User";

export async function POST(request: Request) {
    try {
        const session = await getServerSession();
        if (!session || !session.user) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const { quizId, score, total, answers, startedAt } = await request.json();

        if (!quizId || score === undefined || !total || !answers) {
            return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
        }

        await connectDB();
        const userId = (session.user as any).id;

        const attempt = await QuizAttempt.create({
            userId,
            quizId,
            score,
            total,
            answers,
            startedAt: new Date(startedAt),
            finishedAt: new Date()
        });

        return NextResponse.json({ success: true, attemptId: attempt._id });
    } catch (error) {
        console.error("Failed to submit quiz attempt", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
