import jwt from "jsonwebtoken";

const access_key = process.env.JWT_SECRET_KEY as string;
const refresh_key = process.env.JWT_REFRESH_SECRET_KEY as string;

export const generate_access_token = (user_id: string) => {
    return jwt.sign({ user_id }, access_key, { expiresIn: "15m" });
};

export const generate_refresh_token = (user_id: string) => {
    return jwt.sign({ user_id }, refresh_key, { expiresIn: "30d" });
};
