import { NextResponse } from "next/server";
import { getServerSession } from "@/lib/auth";
import connectDB from "@/lib/db";
import { Root } from "@/models/Root";
import { WordForm } from "@/models/WordForm";
import { Occurrence } from "@/models/Occurrence";

export async function GET(
    request: Request,
    { params }: { params: Promise<{ rootId: string }> }
) {
    try {
        const { rootId } = await params;
        await connectDB();

        const root = await Root.findById(rootId);
        if (!root) {
            return NextResponse.json({ error: "Root not found" }, { status: 404 });
        }

        const derivedWords = await WordForm.find({ rootId });
        const occurrences = await Occurrence.find({ rootId }).limit(10);

        return NextResponse.json({
            ...root.toObject(),
            derivedWords,
            occurrences,
        });
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch root details" }, { status: 500 });
    }
}

export async function PUT(
    request: Request,
    { params }: { params: Promise<{ rootId: string }> }
) {
    try {
        const session = await getServerSession();
        if (!session || (session.user as any).role !== "admin") {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        await connectDB();
        const { rootId } = await params;
        const data = await request.json();

        const root = await Root.findByIdAndUpdate(rootId, data, { new: true });
        if (!root) {
            return NextResponse.json({ error: "Root not found" }, { status: 404 });
        }

        return NextResponse.json(root);
    } catch (error) {
        return NextResponse.json({ error: "Failed to update root" }, { status: 500 });
    }
}

export async function DELETE(
    request: Request,
    { params }: { params: Promise<{ rootId: string }> }
) {
    try {
        const session = await getServerSession();
        if (!session || (session.user as any).role !== "admin") {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        await connectDB();
        const { rootId } = await params;

        const root = await Root.findByIdAndDelete(rootId);
        if (!root) {
            return NextResponse.json({ error: "Root not found" }, { status: 404 });
        }

        return NextResponse.json({ success: true });
    } catch (error) {
        return NextResponse.json({ error: "Failed to delete root" }, { status: 500 });
    }
}
