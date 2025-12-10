import passwordUtils from "../lib/bcrypt";
import { sendEmail } from "../lib/email.service";
import { User, UserCreationAttributes } from "../models/User.model";
import otpTimeService from "../utils/otpTime.service";
import { ClientError } from 'shokhijakhon-error-handler'

export class UserService {
  async createUser(data: UserCreationAttributes) {
    let { otp, otpTime } = otpTimeService();
    await sendEmail(otp, data.email)
    let hashPassword = await passwordUtils.hashPassword(data.password)
    data = { ...data, otp, password: hashPassword, otp_time: otpTime };
    return User.create(data);
  }

  async verfy(data: UserCreationAttributes) {
    let findUser = await User.findOne({ where: { email: data.email } });
    if (!findUser) {
      throw new ClientError('User not found', 404)
    };
    const curentTime = Date.now();
    if (findUser.otp_time < curentTime) {
      await User.update({ otp: null }, { where: { email: data.email } })
      throw new ClientError('otm time expired', 401)
    }
    if (findUser.otp != data.otp) {
      throw new ClientError('otm time expired', 401)
    }

    await User.update({ isVerify: true, otp: null }, { where: { email: data.email } });
  }

  async resendOtp(data: UserCreationAttributes) {
    let findUser = await User.findOne({ where: { email: data.email } });
    if (!findUser) {
      throw new ClientError('User not found', 404)
    };
    let { otp, otpTime } = otpTimeService();
    await sendEmail(otp, data.email)
    data = { ...data, isVerify: false, otp, otp_time: otpTime };
    await User.update(data, { where: { email: data.email } });
  }

  async login(data: UserCreationAttributes) {
    let findUser = await User.findOne({ where: { email: data.email } });
    if (!findUser) {
      throw new ClientError('User not found', 404)
    };
    let checkPassword = await passwordUtils.comparePassword(data.password, findUser.password)
    if (!checkPassword) {
      throw new ClientError('User not found', 404)
    };
    if (findUser.isVerify === false) {
      throw new ClientError('Please accaount verify', 404)
    };
    return findUser;
  }
}
