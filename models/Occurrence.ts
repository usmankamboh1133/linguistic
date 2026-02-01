import mongoose, { Schema, model, models } from "mongoose";

export interface IOccurrence {
    _id: string;
    rootId?: mongoose.Types.ObjectId;
    wordFormId?: mongoose.Types.ObjectId;
    surah: number;
    ayah: number;
    snippet_ar: string;
    highlightWord: string;
    snippet_en?: string;
    createdAt: Date;
}

const OccurrenceSchema = new Schema<IOccurrence>(
    {
        rootId: { type: Schema.Types.ObjectId, ref: "Root" },
        wordFormId: { type: Schema.Types.ObjectId, ref: "WordForm" },
        surah: { type: Number, required: true },
        ayah: { type: Number, required: true },
        snippet_ar: { type: String, required: true },
        highlightWord: { type: String, required: true },
        snippet_en: String,
    },
    { timestamps: true }
);

// Compound index for efficient queries
OccurrenceSchema.index({ rootId: 1, surah: 1, ayah: 1 });
OccurrenceSchema.index({ wordFormId: 1, surah: 1, ayah: 1 });

export const Occurrence =
    models.Occurrence || model<IOccurrence>("Occurrence", OccurrenceSchema);
