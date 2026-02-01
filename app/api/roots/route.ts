import { NextResponse } from "next/server";
import { getServerSession } from "@/lib/auth";
import connectDB from "@/lib/db";
import { Root } from "@/models/Root";

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get("q");

    try {
        await connectDB();

        let roots;
        if (query) {
            roots = await Root.find({
                $or: [
                    { rootArabic: new RegExp(query, "i") },
                    { transliteration: new RegExp(query, "i") },
                    { meanings_en: new RegExp(query, "i") },
                ],
            }).limit(20);
        } else {
            roots = await Root.find().limit(20);
        }

        return NextResponse.json(roots);
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch roots" }, { status: 500 });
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

        const root = await Root.create(data);
        return NextResponse.json(root, { status: 201 });
    } catch (error) {
        console.error("Failed to create root", error);
        return NextResponse.json({ error: "Failed to create root" }, { status: 500 });
    }
}
