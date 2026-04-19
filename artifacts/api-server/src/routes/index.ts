import { Router, type IRouter } from "express";
import healthRouter from "./health";
import noorTelemetryRouter from "./noorTelemetry";

const router: IRouter = Router();

router.use(healthRouter);
router.use(noorTelemetryRouter);

export default router;
