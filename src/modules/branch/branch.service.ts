const getAllBranches = () => {
     const branches = [
    { id: 1, name: 'Branch 1' },
    { id: 2, name: 'Branch 2' },
  ];

  return branches;
}


export const branchesService = {
  getAllBranches,
};