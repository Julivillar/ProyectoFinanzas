import { Schema, model, Document, Types } from "mongoose";

export interface ICategory extends Document {
  name: string;
  type: "income" | "expense";
  color?: string;
  userId: Types.ObjectId;
}

const categorySchema = new Schema<ICategory>(
  {
    name: { type: String, required: true },
    type: { type: String, enum: ["income", "expense"], required: true },
    color: { type: String },
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
);

export const Category = model<ICategory>("Category", categorySchema);
