import { NextFunction, Request, Response } from "express";
import { branchesService } from "./branch.service.js";

const getAllBranches = (req:Request, res:Response , next:NextFunction) => {
  const branches = branchesService.getAllBranches();
 try {
    res.status(200).json({
      success: true,
      message: "Branches retrieved successfully",
      data: branches,
    });
  } catch (error) {
    next(error);
    // res.status(500).json({
    //   success: false,
    //   message: "Failed to retrieve branches",
    //   error: error instanceof Error ? error.message : "Unknown error",
    // });

  }
};




export const branchesController = {
  getAllBranches,
};