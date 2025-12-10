import c from 'config';
import nodemailer from 'nodemailer';

export const sendEmail = async (otp: number, email: string) => {
    const transport = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: c.get('SMTP_USER'),
            pass: c.get('SMTP_PASS')
        }
    });

    await transport.sendMail({
        from: c.get('SMTP_USER'),
        to: email,
        subject: 'OTP Verifaction',
        text: `OTP faqat 2 daqiqa amal qiladi ${otp}`
    })
}