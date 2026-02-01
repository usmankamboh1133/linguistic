import mongoose, { Schema, model, models } from "mongoose";

export interface IUserVocab {
    _id: string;
    userId: mongoose.Types.ObjectId;
    wordFormId: mongoose.Types.ObjectId;
    masteryScore: number; // 0-100
    lastReviewedAt?: Date;
    nextReviewAt?: Date;
    mistakesCount: number;
    createdAt: Date;
    updatedAt: Date;
}

const UserVocabSchema = new Schema<IUserVocab>(
    {
        userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
        wordFormId: {
            type: Schema.Types.ObjectId,
            ref: "WordForm",
            required: true,
        },
        masteryScore: { type: Number, default: 0, min: 0, max: 100 },
        lastReviewedAt: Date,
        nextReviewAt: Date,
        mistakesCount: { type: Number, default: 0 },
    },
    { timestamps: true }
);

UserVocabSchema.index({ userId: 1, wordFormId: 1 }, { unique: true });
UserVocabSchema.index({ userId: 1, nextReviewAt: 1 });

export const UserVocab =
    models.UserVocab || model<IUserVocab>("UserVocab", UserVocabSchema);
