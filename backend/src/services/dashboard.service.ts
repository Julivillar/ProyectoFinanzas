import mongoose from "mongoose";
import { Transaction } from "../models/transaction.model";

export async function calculateSummary(userId: string) {
  const transactions = await Transaction.find({ userId });

  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpense;

  return { totalIncome, totalExpense, balance };
}

export async function groupByCategory(userId: string, type: "income" | "expense") {
  const result = await Transaction.aggregate([
    { $match: { userId: new mongoose.Types.ObjectId(userId), type } },
    {
      $group: {
        _id: "$category",
        total: { $sum: "$amount" },
      },
    },
    {
      $project: {
        _id: 0,
        category: "$_id",
        total: 1,
      },
    },
    { $sort: { total: -1 } }
  ]);

  return result;
}

export async function groupByTimePeriod(
  userId: string,
  groupBy: "month" | "week" | "year",
  from?: string,
  to?: string
) {
  const match: any = { userId: new mongoose.Types.ObjectId(userId) };

  if (from || to) {
    match.date = {};
    if (from) match.date.$gte = new Date(from);
    if (to) match.date.$lte = new Date(to);
  }

  const groupFormat =
    groupBy === "month" ? "%Y-%m" :
    groupBy === "year" ? "%Y" :
    "%Y-%U"; // Semana del año

  const result = await Transaction.aggregate([
    { $match: match },
    {
      $group: {
        _id: {
          period: { $dateToString: { format: groupFormat, date: "$date" } },
          type: "$type"
        },
        total: { $sum: "$amount" }
      }
    },
    {
      $group: {
        _id: "$_id.period",
        values: {
          $push: {
            k: "$_id.type",
            v: "$total"
          }
        }
      }
    },
    {
      $project: {
        _id: 0,
        period: "$_id",
        income: {
          $let: {
            vars: {
              dict: { $arrayToObject: "$values" }
            },
            in: { $ifNull: ["$$dict.income", 0] }
          }
        },
        expense: {
          $let: {
            vars: {
              dict: { $arrayToObject: "$values" }
            },
            in: { $ifNull: ["$$dict.expense", 0] }
          }
        }
      }
    },
    { $sort: { period: 1 } }
  ]);

  return result;
}

