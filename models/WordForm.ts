import mongoose, { Schema, model, models } from "mongoose";

interface IExample {
    surah: number;
    ayah: number;
    snippet_ar: string;
    snippet_en?: string;
}

export interface IWordForm {
    _id: string;
    rootId: mongoose.Types.ObjectId;
    wordArabic: string;
    transliteration: string;
    pattern: string; // wazn
    type: "verb" | "noun" | "masdar" | "participle" | "adjective" | "other";
    meanings_en: string[];
    meanings_ar: string[];
    examples: IExample[];
    createdAt: Date;
    updatedAt: Date;
}

const WordFormSchema = new Schema<IWordForm>(
    {
        rootId: { type: Schema.Types.ObjectId, ref: "Root", required: true },
        wordArabic: { type: String, required: true },
        transliteration: { type: String, required: true },
        pattern: { type: String, required: true },
        type: {
            type: String,
            enum: ["verb", "noun", "masdar", "participle", "adjective", "other"],
            required: true,
        },
        meanings_en: [{ type: String }],
        meanings_ar: [{ type: String }],
        examples: [
            {
                surah: Number,
                ayah: Number,
                snippet_ar: String,
                snippet_en: String,
            },
        ],
    },
    { timestamps: true }
);

// Text index
WordFormSchema.index({ wordArabic: "text", transliteration: "text" });

export const WordForm =
    models.WordForm || model<IWordForm>("WordForm", WordFormSchema);
