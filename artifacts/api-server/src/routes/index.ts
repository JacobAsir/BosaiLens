import { Router, type IRouter } from "express";
import healthRouter from "./health";
import regionsRouter from "./regions";
import alertsRouter from "./alerts";
import preparednessRouter from "./preparedness";
import interpretRouter from "./interpret";

const router: IRouter = Router();

router.use(healthRouter);
router.use(regionsRouter);
router.use(alertsRouter);
router.use(preparednessRouter);
router.use(interpretRouter);

export default router;
