import mongoose, { Schema, model, models } from "mongoose";

export interface IUser {
    _id: string;
    name: string;
    email: string;
    passwordHash?: string;
    role: "student" | "contributor" | "admin";
    preferredLanguage: "en" | "ar";
    studyGoalMinutes: 5 | 10 | 15;
    level: "beginner" | "intermediate" | "advanced";
    streak: number;
    lastActive: Date;
    createdAt: Date;
}

const UserSchema = new Schema<IUser>(
    {
        name: { type: String, required: true },
        email: { type: String, required: true, unique: true, lowercase: true },
        passwordHash: { type: String },
        role: {
            type: String,
            enum: ["student", "contributor", "admin"],
            default: "student",
        },
        preferredLanguage: { type: String, enum: ["en", "ar"], default: "en" },
        studyGoalMinutes: { type: Number, enum: [5, 10, 15], default: 10 },
        level: {
            type: String,
            enum: ["beginner", "intermediate", "advanced"],
            default: "beginner",
        },
        streak: { type: Number, default: 0 },
        lastActive: { type: Date, default: Date.now },
    },
    { timestamps: true }
);

export const User = models.User || model<IUser>("User", UserSchema);
