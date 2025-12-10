import { Request, Response } from "express";
import { UserService } from "../services/auth.service";
import { globalError } from "shokhijakhon-error-handler"
import { token } from "../lib/token";


const service = new UserService();

export const createUser = async (req: Request, res: Response) => {
  try {
    const user = await service.createUser(req.body);
    return res.status(201).json({ message: 'User create successfully', user, status: 201 });
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const VERYFY = async (req: Request, res: Response) => {
  try {
    const verfy = await service.verfy(req.body);
    return res.json({ message: 'User is verfy successfully', status: 200 })
  } catch (error) {
    return globalError(error, res)
  }
};

export const RESENDOTP = async (req: Request, res: Response) => {
  try {
    const resnedOTP = await service.resendOtp(req.body);
    return res.json({ message: 'RESEND OTP successfully', status: 200 })
  } catch (error) {
    return globalError(error, res)
  }
};

export const LOGIN = async (req:Request, res:Response) => {
  try {
    let user = await service.login(req.body);
    let payload = {
      user_name: user.username,
      userAgent: req.headers['user-agent'] || ''
    }
    let accessToken = token.accessToken(payload)
    return res.status(200).json({ message: 'Login successfully', accessToken, status: 200 })
  } catch (error) {
    return globalError(error, res)
  }
}