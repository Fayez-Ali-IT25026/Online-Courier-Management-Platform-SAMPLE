import { Router } from 'express';
import { branchesRouter } from '../modules/branch/branch.route.js';

const router = Router();
const moduleRoutes = [
  {
    path: '/branches',
    route: branchesRouter,
  },
];
moduleRoutes.forEach((route) => {
  router.use(route.path, route.route);
});
export default router;