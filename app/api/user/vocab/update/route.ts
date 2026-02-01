import { NextResponse } from "next/server";
import { getServerSession } from "@/lib/auth";
import connectDB from "@/lib/db";
import { UserVocab } from "@/models/UserVocab";
import "@/models/WordForm";
import "@/models/User";

export async function POST(request: Request) {
    try {
        const session = await getServerSession();
        if (!session || !session.user) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const { wordFormId, correct } = await request.json();
        if (!wordFormId) {
            return NextResponse.json({ error: "Missing wordFormId" }, { status: 400 });
        }

        await connectDB();
        const userId = (session.user as any).id;

        const entry = await UserVocab.findOne({ userId, wordFormId });
        if (!entry) {
            return NextResponse.json({ error: "Vocabulary entry not found" }, { status: 404 });
        }

        // Simple spaced repetition logic
        let newMastery = entry.masteryScore;
        let nextIntervalDays = 1;

        if (correct) {
            newMastery = Math.min(100, newMastery + 15);
            // Example intervals: 1, 3, 7, 14, 30 days
            if (newMastery > 90) nextIntervalDays = 30;
            else if (newMastery > 75) nextIntervalDays = 14;
            else if (newMastery > 50) nextIntervalDays = 7;
            else if (newMastery > 30) nextIntervalDays = 3;
        } else {
            newMastery = Math.max(0, newMastery - 10);
            entry.mistakesCount = (entry.mistakesCount || 0) + 1;
            nextIntervalDays = 0.1; // 2.4 hours
        }

        entry.masteryScore = newMastery;
        entry.lastReviewedAt = new Date();
        entry.nextReviewAt = new Date(Date.now() + nextIntervalDays * 24 * 60 * 60 * 1000);

        await entry.save();

        return NextResponse.json({ success: true, masteryScore: newMastery, nextReviewAt: entry.nextReviewAt });
    } catch (error) {
        console.error("Failed to update vocabulary mastery", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
