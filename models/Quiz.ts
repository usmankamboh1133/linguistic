import mongoose, { Schema, model, models } from "mongoose";

export interface IQuiz {
    _id: string;
    title_en: string;
    title_ar: string;
    topic: string;
    level: "beginner" | "intermediate" | "advanced";
    lessonId?: mongoose.Types.ObjectId;
    modeDefault: "practice" | "exam";
    durationSeconds?: number;
    published: boolean;
    createdAt: Date;
    updatedAt: Date;
}

const QuizSchema = new Schema<IQuiz>(
    {
        title_en: { type: String, required: true },
        title_ar: { type: String, required: true },
        topic: { type: String, required: true },
        level: {
            type: String,
            enum: ["beginner", "intermediate", "advanced"],
            required: true,
        },
        lessonId: { type: Schema.Types.ObjectId, ref: "Lesson" },
        modeDefault: {
            type: String,
            enum: ["practice", "exam"],
            default: "practice",
        },
        durationSeconds: Number,
        published: { type: Boolean, default: false },
    },
    { timestamps: true }
);

export const Quiz = models.Quiz || model<IQuiz>("Quiz", QuizSchema);
