import { Schema, model, Document, Types } from "mongoose";

export interface ITransaction extends Document {
  amount: number;
  type: "income" | "expense";
  category: string;
  date: Date;
  description?: string;
  userId: Types.ObjectId;
}

const transactionSchema = new Schema<ITransaction>(
  {
    amount: { type: Number, required: true },
    type: { type: String, enum: ["income", "expense"], required: true },
    category: { type: String, required: true },
    date: { type: Date, required: true },
    description: { type: String },
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
);

export const Transaction = model<ITransaction>("Transaction", transactionSchema);
