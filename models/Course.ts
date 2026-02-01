import mongoose, { Schema, model, models } from "mongoose";

export interface ICourse {
    _id: string;
    title_en: string;
    title_ar: string;
    description_en: string;
    description_ar: string;
    level: "beginner" | "intermediate" | "advanced";
    tags: string[];
    published: boolean;
    order: number;
    createdAt: Date;
    updatedAt: Date;
}

const CourseSchema = new Schema<ICourse>(
    {
        title_en: { type: String, required: true },
        title_ar: { type: String, required: true },
        description_en: { type: String, required: true },
        description_ar: { type: String, required: true },
        level: {
            type: String,
            enum: ["beginner", "intermediate", "advanced"],
            required: true,
        },
        tags: [{ type: String }],
        published: { type: Boolean, default: false },
        order: { type: Number, default: 0 },
    },
    { timestamps: true }
);

export const Course = models.Course || model<ICourse>("Course", CourseSchema);
