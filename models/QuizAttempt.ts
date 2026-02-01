import mongoose, { Schema, model, models } from "mongoose";

interface IAnswer {
    questionId: mongoose.Types.ObjectId;
    userAnswer: string;
    correct: boolean;
}

export interface IQuizAttempt {
    _id: string;
    userId: mongoose.Types.ObjectId;
    quizId: mongoose.Types.ObjectId;
    score: number;
    total: number;
    answers: IAnswer[];
    startedAt: Date;
    finishedAt: Date;
    createdAt: Date;
}

const QuizAttemptSchema = new Schema<IQuizAttempt>(
    {
        userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
        quizId: { type: Schema.Types.ObjectId, ref: "Quiz", required: true },
        score: { type: Number, required: true },
        total: { type: Number, required: true },
        answers: [
            {
                questionId: { type: Schema.Types.ObjectId, ref: "Question" },
                userAnswer: String,
                correct: Boolean,
            },
        ],
        startedAt: { type: Date, required: true },
        finishedAt: { type: Date, required: true },
    },
    { timestamps: true }
);

QuizAttemptSchema.index({ userId: 1, quizId: 1 });

export const QuizAttempt =
    models.QuizAttempt || model<IQuizAttempt>("QuizAttempt", QuizAttemptSchema);
