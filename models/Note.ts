import mongoose, { Schema, model, models } from "mongoose";

export interface INote {
    _id: string;
    userId: mongoose.Types.ObjectId;
    entityType: "lesson" | "root" | "word" | "occurrence";
    entityId: mongoose.Types.ObjectId;
    text: string;
    tags: string[];
    createdAt: Date;
    updatedAt: Date;
}

const NoteSchema = new Schema<INote>(
    {
        userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
        entityType: {
            type: String,
            enum: ["lesson", "root", "word", "occurrence"],
            required: true,
        },
        entityId: { type: Schema.Types.ObjectId, required: true },
        text: { type: String, required: true },
        tags: [{ type: String }],
    },
    { timestamps: true }
);

NoteSchema.index({ userId: 1, entityType: 1 });

export const Note = models.Note || model<INote>("Note", NoteSchema);
