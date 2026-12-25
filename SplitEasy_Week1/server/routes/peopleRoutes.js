
import express from "express";

import {
  getPeople,
  addPerson,
  deletePerson,
} from "../controllers/peopleController.js";

const router = express.Router();

router.get("/", getPeople);
router.post("/", addPerson);
router.delete("/:id", deletePerson);

export default router;
