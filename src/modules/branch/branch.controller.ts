const getAllBranches = (req, res) => {
  const branches = [
    { id: 1, name: 'Branch 1' },
    { id: 2, name: 'Branch 2' },
  ];

  res.status(200).json({
    success: true,
    data: branches,
  });
};




export const branchesController = {
  getAllBranches,
};