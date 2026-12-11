import { IBranch } from "./branch.interface.js";
import { Branch } from "./branch.model.js";




// const getAllBranches = () => {
//      const branches = [
//     { id: 1, name: 'Branch 1' },
//     { id: 2, name: 'Branch 2' },
//   ];

//   return branches;
// }
const getAllBranches = async () => {
    const branches = await Branch.find();
  return branches;
}




const createBranch = async (payload: IBranch) => {

   const existingBranch = await Branch.findOne({
    branchCode: payload.branchCode,
  });

  if (existingBranch) {
    throw new Error(
      `Branch with code ${payload.branchCode} already exists.`
    );
  }

  // Create a new branch
  const newBranch = new Branch(payload);
  // return await branch.save();
  return  newBranch;
};



const getBranchById = async (id: string) => {
  const branch = await Branch.findById(id);
  if (!branch) {
    throw new Error(`Branch with ID ${id} not found.`);
  }
  return branch;
};

export const branchesService = {
  getAllBranches,
  createBranch,
  getBranchById,
};
