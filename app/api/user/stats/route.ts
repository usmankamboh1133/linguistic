import { NextResponse } from "next/server";
import { getServerSession } from "@/lib/auth";
import connectDB from "@/lib/db";
import { UserProgress } from "@/models/UserProgress";
import { UserVocab } from "@/models/UserVocab";
import { User } from "@/models/User";
import { QuizAttempt } from "@/models/QuizAttempt";

// Ensure related models are registered
import "@/models/WordForm";
import "@/models/Quiz";
import "@/models/Lesson";

export async function GET() {
    try {
        const session = await getServerSession();
        if (!session || !session.user) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        await connectDB();
        const userId = (session.user as any).id;

        const user = await User.findById(userId).lean();
        const totalLessonsCompleted = await UserProgress.countDocuments({ userId, completed: true });
        const rootsLearned = await UserVocab.countDocuments({ userId, masteryScore: { $gte: 80 } });
        const vocabCount = await UserVocab.countDocuments({ userId });

        const quizAttempts = await QuizAttempt.find({ userId }).lean();
        const quizAverage = quizAttempts.length > 0
            ? Math.round(quizAttempts.reduce((acc: number, curr: any) => acc + (curr.score / (curr.total || 1)) * 100, 0) / quizAttempts.length)
            : 0;

        // Mocking some stats that would require more complex logic
        const patternsMastered = Math.floor(totalLessonsCompleted * 1.5);
        const syntaxAccuracy = 85;

        return NextResponse.json({
            streak: user?.streak || 0,
            rootsLearned,
            patternsMastered,
            syntaxAccuracy,
            quizAverage,
            dailyGoalProgress: 60,
            totalLessonsCompleted,
            vocabCount
        });
    } catch (error) {
        console.error("Failed to fetch user stats", error);
        return NextResponse.json({ error: "Failed to fetch stats" }, { status: 500 });
    }
}
