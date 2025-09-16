import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import user_router from "./routers/user.router";
import comment_router from "./routers/comments.router";
import awakening_router from "./routers/awakening.router";
import code from "./routers/forgot.password.router";
import pay from "./routers/pay_bill.router";
import cookieParser from "cookie-parser";
import adminRouter from "./routers/admin.router";
import stripeRouter from "./routers/stripe.router";
import stripeWebhook from "./helpers/stripe.webhook";
import setting from "./routers/setting.router";
import http from "http"
import { initSocket } from "./helpers/socket";
import googleRouter from "./routers/google.oauth";
dotenv.config();
const app = express();
const port = process.env.PORT;
const server = http.createServer(app);

initSocket(server);

app.use(cors({
    origin: "http://localhost:2030",
    credentials: true
}));
app.use("/stripe", stripeWebhook);
app.use(express.json());
app.use(cookieParser());
app.use("/api/users", user_router);
app.use("/api/auth", googleRouter);
app.use("/api/comment", comment_router);
app.use("/api/message", awakening_router);
app.use("/api/manage", adminRouter);
app.use("/api/code", code);
app.use("/api/bill", pay);
app.use("/api/stripe", stripeRouter);
app.use("/api/setting", setting);

server.listen(port, () => console.log(`Server is listening on port ${port}`))