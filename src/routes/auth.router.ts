import { Router } from 'express';
import { createUser, LOGIN, RESENDOTP, VERYFY } from '../controllers/auth.controller';
const authRouter = Router();

authRouter.post('/create', createUser);
authRouter.post('/verify', VERYFY);
authRouter.post('/resend', RESENDOTP);
authRouter.post('/login', LOGIN)

export default authRouter;