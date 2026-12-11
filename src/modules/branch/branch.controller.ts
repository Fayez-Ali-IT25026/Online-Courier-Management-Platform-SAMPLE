import { NextFunction, Request, Response } from "express";
import { branchesService } from "./branch.service.js";

const getAllBranches = async (req:Request, res:Response , next:NextFunction) => {
  const branches = await branchesService.getAllBranches();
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



const createBranch = async (req:Request, res:Response , next:NextFunction) => {

  const branches = await branchesService.createBranch(req.body);
 try {
    res.status(200).json({
      success: true,
      message: "Branch created successfully",
      data: branches,
    });
  } catch (error) {
    next(error);
  

  }
};


const getBranchById = async (req:Request, res:Response , next:NextFunction) => {

  const branches = await branchesService.getBranchById(req.params.id as string);
 try {
    res.status(200).json({
      success: true,
      message: "Branch retrieved successfully",
      data: branches,
    });
  } catch (error) {
    next(error);
  

  }
};




export const branchesController = {
  getAllBranches,
  createBranch,
  getBranchById,
};