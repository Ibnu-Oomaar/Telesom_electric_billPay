import { Router } from "express";
import { googleCallBack } from "../controllers/user.controller";

const googleRouter = Router();

googleRouter.post("/google/callback", googleCallBack);

export default googleRouter;
