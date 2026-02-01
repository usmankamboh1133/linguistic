import { NextResponse } from "next/server";
import { getServerSession } from "@/lib/auth";
import connectDB from "@/lib/db";
import { UserVocab } from "@/models/UserVocab";
import "@/models/WordForm"; // Ensure model is registered

export async function GET() {
    try {
        const session = await getServerSession();
        if (!session || !session.user) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        await connectDB();
        const userId = (session.user as any).id;

        const vocab = await UserVocab.find({ userId })
            .populate("wordFormId")
            .lean();

        return NextResponse.json(vocab);
    } catch (error) {
        console.error("Failed to fetch user vocab", error);
        return NextResponse.json({ error: "Failed to fetch vocab" }, { status: 500 });
    }
}
