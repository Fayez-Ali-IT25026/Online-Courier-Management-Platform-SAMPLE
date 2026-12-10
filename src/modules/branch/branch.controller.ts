import { branchesService } from "./branch.service.js";

const getAllBranches = (req, res) => {
  const branches = branchesService.getAllBranches();

  res.status(200).json({
    success: true,
    data: branches,
  });
};




export const branchesController = {
  getAllBranches,
};