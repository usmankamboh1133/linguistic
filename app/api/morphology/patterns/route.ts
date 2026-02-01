import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import { WordForm } from "@/models/WordForm";

export async function GET() {
    try {
        await connectDB();

        // Get all unique patterns and their counts
        const patterns = await WordForm.aggregate([
            {
                $group: {
                    _id: "$pattern",
                    count: { $sum: 1 },
                    examples: { $push: "$wordArabic" }
                }
            },
            {
                $project: {
                    pattern: "$_id",
                    count: 1,
                    example: { $arrayElemAt: ["$examples", 0] },
                    _id: 0
                }
            },
            { $sort: { count: -1 } }
        ]);

        return NextResponse.json(patterns);
    } catch (error) {
        console.error("Failed to fetch patterns", error);
        return NextResponse.json({ error: "Failed to fetch patterns" }, { status: 500 });
    }
}
