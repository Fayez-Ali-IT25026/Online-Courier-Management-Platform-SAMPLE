import { branchesController } from "./branch.controller.js";
import express from "express";


const router = express.Router();

router.get("/", branchesController.getAllBranches);
// app.get('/branches', branchesController.getAllBranches);

export const branchesRouter = router;