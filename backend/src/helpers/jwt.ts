import jwt from "jsonwebtoken"
const key = process.env.JWT_SECRET_KEY

export const generate_token = (user_id: string) => {
    return jwt.sign({user_id}, key as string, {expiresIn: "30d"});
}