import mongoose, { Schema, model, models } from "mongoose";

interface ISection {
    heading_en: string;
    heading_ar: string;
    content_en: string;
    content_ar: string;
    examples: string[];
}

export interface ILesson {
    _id: string;
    courseId: mongoose.Types.ObjectId;
    title_en: string;
    title_ar: string;
    sections: ISection[];
    estimatedMinutes: number;
    order: number;
    published: boolean;
    createdAt: Date;
    updatedAt: Date;
}

const LessonSchema = new Schema<ILesson>(
    {
        courseId: { type: Schema.Types.ObjectId, ref: "Course", required: true },
        title_en: { type: String, required: true },
        title_ar: { type: String, required: true },
        sections: [
            {
                heading_en: String,
                heading_ar: String,
                content_en: String,
                content_ar: String,
                examples: [String],
            },
        ],
        estimatedMinutes: { type: Number, default: 10 },
        order: { type: Number, default: 0 },
        published: { type: Boolean, default: false },
    },
    { timestamps: true }
);

export const Lesson = models.Lesson || model<ILesson>("Lesson", LessonSchema);
