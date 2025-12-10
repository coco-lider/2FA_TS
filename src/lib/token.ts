import c from 'config';
import jwt from 'jsonwebtoken';

interface Payload{
    user_name:string,
    userAgent: string
}

export class token {
    static accessToken(payload: Payload) {
        return jwt.sign(payload, c.get('JWT_SECRET_KEY'), { expiresIn: '7d' })
    }

    static tokenVerify(token: string) {
        return jwt.verify(token, c.get('JWT_SECRET_KEY'))
    }
}