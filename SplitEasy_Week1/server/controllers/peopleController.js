
import mongoose from "mongoose";
import Person from "../models/Person.js";
import Expense from "../models/Expense.js";

// GET all people
export const getPeople = async (req, res) => {
  try {
    const people = await Person.find().sort({ createdAt: 1 });

    res.status(200).json(people);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// POST add person
export const addPerson = async (req, res) => {
  try {
    const { name } = req.body;

    if (typeof name !== "string" || !name.trim()) {
      return res.status(400).json({
        message: "Person name is required",
      });
    }

    const cleanName = name.trim();

    const existingPerson = await Person.findOne({
      name: { $regex: `^${cleanName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`, $options: "i" },
    });

    if (existingPerson) {
      return res.status(400).json({
        message: "Person already exists",
      });
    }

    const person = await Person.create({
      name: cleanName,
    });

    res.status(201).json(person);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE person and related expenses
export const deletePerson = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(404).json({
        message: "Person not found",
      });
    }

    const person = await Person.findById(id);

    if (!person) {
      return res.status(404).json({
        message: "Person not found",
      });
    }

    // Delete expenses paid by this person
    await Expense.deleteMany({
      paidBy: person.name,
    });

    // Remove person from other expenses' participants
    await Expense.updateMany(
      {},
      {
        $pull: {
          participants: person.name,
        },
      }
    );

    await Person.findByIdAndDelete(id);

    res.status(200).json({
      message: "Person and related expenses updated successfully",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
