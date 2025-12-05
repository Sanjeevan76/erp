import express from "express";
import { getCollegeDetails, addCollegeData } from "../Controllers/collegeController.js";

const router = express.Router();

router.get("/", getCollegeDetails);
router.post("/", addCollegeData);

export default router;
