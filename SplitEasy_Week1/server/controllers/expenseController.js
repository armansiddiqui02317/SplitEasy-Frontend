
import mongoose from "mongoose";
import Expense from "../models/Expense.js";
import Person from "../models/Person.js";

// GET all expenses
export const getExpenses = async (req, res) => {
  try {
    const expenses = await Expense.find().sort({ date: -1 });
    res.status(200).json(expenses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// POST add expense
export const addExpense = async (req, res) => {
  try {
    const { description, amount, paidBy, participants } = req.body;

    if (typeof description !== "string" || !description.trim()) {
      return res.status(400).json({
        message: "Description is required",
      });
    }

    if (
      amount === undefined ||
      amount === null ||
      !Number.isFinite(Number(amount)) ||
      Number(amount) <= 0
    ) {
      return res.status(400).json({
        message: "Amount must be greater than 0",
      });
    }

    if (typeof paidBy !== "string" || !paidBy.trim()) {
      return res.status(400).json({
        message: "Paid by is required",
      });
    }

    const person = await Person.findOne({ name: paidBy.trim() });

    if (!person) {
      return res.status(400).json({
        message: "Unknown person. Please add the person first.",
      });
    }

    let participantNames = [];

    if (participants !== undefined) {
      if (!Array.isArray(participants) || participants.length === 0) {
        return res.status(400).json({
          message: "Select at least one participant",
        });
      }

      const uniqueNames = [...new Set(participants)];

      const foundPeople = await Person.find({
        name: { $in: uniqueNames },
      });

      if (foundPeople.length !== uniqueNames.length) {
        return res.status(400).json({
          message: "One or more participants are invalid",
        });
      }

      participantNames = foundPeople.map((p) => p.name);
    } else {
      const allPeople = await Person.find();
      participantNames = allPeople.map((p) => p.name);
    }

    const expense = await Expense.create({
      description: description.trim(),
      amount: Number(amount),
      paidBy: person.name,
      participants: participantNames,
    });

    res.status(201).json(expense);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// PUT update expense
export const updateExpense = async (req, res) => {
  try {
    const { id } = req.params;
    const { description, amount, paidBy, participants, date } = req.body;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(404).json({ message: "Expense not found" });
    }

    const expense = await Expense.findById(id);

    if (!expense) {
      return res.status(404).json({ message: "Expense not found" });
    }

    if (description !== undefined) {
      if (typeof description !== "string" || !description.trim()) {
        return res.status(400).json({
          message: "Description is required",
        });
      }
      expense.description = description.trim();
    }

    if (amount !== undefined) {
      if (
        !Number.isFinite(Number(amount)) ||
        Number(amount) <= 0
      ) {
        return res.status(400).json({
          message: "Amount must be greater than 0",
        });
      }
      expense.amount = Number(amount);
    }

    if (paidBy !== undefined) {
      if (typeof paidBy !== "string" || !paidBy.trim()) {
        return res.status(400).json({
          message: "Paid by is required",
        });
      }

      const person = await Person.findOne({ name: paidBy.trim() });

      if (!person) {
        return res.status(400).json({
          message: "Unknown person",
        });
      }

      expense.paidBy = person.name;
    }

    if (participants !== undefined) {
      if (!Array.isArray(participants) || participants.length === 0) {
        return res.status(400).json({
          message: "Select at least one participant",
        });
      }

      const uniqueNames = [...new Set(participants)];
      const foundPeople = await Person.find({
        name: { $in: uniqueNames },
      });

      if (foundPeople.length !== uniqueNames.length) {
        return res.status(400).json({
          message: "One or more participants are invalid",
        });
      }

      expense.participants = foundPeople.map((p) => p.name);
    }

    if (date !== undefined) {
      const parsedDate = new Date(date);

      if (Number.isNaN(parsedDate.getTime())) {
        return res.status(400).json({
          message: "Invalid date",
        });
      }

      expense.date = parsedDate;
    }

    await expense.save();

    res.status(200).json(expense);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE expense
export const deleteExpense = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(404).json({
        message: "Expense not found",
      });
    }

    const expense = await Expense.findByIdAndDelete(id);

    if (!expense) {
      return res.status(404).json({
        message: "Expense not found",
      });
    }

    res.status(200).json({
      message: "Expense deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
