import mongoose, { Schema, model, models } from "mongoose";

export interface IUserProgress {
    _id: string;
    userId: mongoose.Types.ObjectId;
    lessonId: mongoose.Types.ObjectId;
    completed: boolean;
    score?: number;
    timeSpentSeconds: number;
    createdAt: Date;
    updatedAt: Date;
}

const UserProgressSchema = new Schema<IUserProgress>(
    {
        userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
        lessonId: { type: Schema.Types.ObjectId, ref: "Lesson", required: true },
        completed: { type: Boolean, default: false },
        score: Number,
        timeSpentSeconds: { type: Number, default: 0 },
    },
    { timestamps: true }
);

UserProgressSchema.index({ userId: 1, lessonId: 1 }, { unique: true });

export const UserProgress =
    models.UserProgress ||
    model<IUserProgress>("UserProgress", UserProgressSchema);
