import mongoose, { Schema, model, models } from "mongoose";

export interface IRoot {
    _id: string;
    rootArabic: string;
    transliteration: string;
    meanings_en: string[];
    meanings_ar: string[];
    semanticTags: string[];
    notes_en?: string;
    notes_ar?: string;
    createdAt: Date;
    updatedAt: Date;
}

const RootSchema = new Schema<IRoot>(
    {
        rootArabic: { type: String, required: true, unique: true },
        transliteration: { type: String, required: true },
        meanings_en: [{ type: String }],
        meanings_ar: [{ type: String }],
        semanticTags: [{ type: String }],
        notes_en: String,
        notes_ar: String,
    },
    { timestamps: true }
);

// Text index for searchability
RootSchema.index({
    rootArabic: "text",
    transliteration: "text",
    meanings_en: "text",
    meanings_ar: "text",
});

export const Root = models.Root || model<IRoot>("Root", RootSchema);
