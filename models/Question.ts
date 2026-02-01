import mongoose, { Schema, model, models } from "mongoose";

export interface IQuestion {
    _id: string;
    quizId: mongoose.Types.ObjectId;
    type: "mcq" | "match" | "fill" | "syntax" | "pattern";
    prompt_en: string;
    prompt_ar: string;
    options_en?: string[];
    options_ar?: string[];
    correctAnswer: string; // JSON string for flexibility
    explanation_en: string;
    explanation_ar: string;
    difficulty: 1 | 2 | 3 | 4 | 5;
    createdAt: Date;
    updatedAt: Date;
}

const QuestionSchema = new Schema<IQuestion>(
    {
        quizId: { type: Schema.Types.ObjectId, ref: "Quiz", required: true },
        type: {
            type: String,
            enum: ["mcq", "match", "fill", "syntax", "pattern"],
            required: true,
        },
        prompt_en: { type: String, required: true },
        prompt_ar: { type: String, required: true },
        options_en: [String],
        options_ar: [String],
        correctAnswer: { type: String, required: true },
        explanation_en: { type: String, required: true },
        explanation_ar: { type: String, required: true },
        difficulty: { type: Number, enum: [1, 2, 3, 4, 5], default: 3 },
    },
    { timestamps: true }
);

export const Question =
    models.Question || model<IQuestion>("Question", QuestionSchema);
