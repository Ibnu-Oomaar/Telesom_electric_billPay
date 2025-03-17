import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import user_router from "./routers/user.router";
import profile_router from "./routers/profile.router";
dotenv.config();
const app = express();
const port = process.env.PORT

app.use(cors({
    origin: "http://localhost:2030"
}));
app.use(express.json());
app.use("/api/users", user_router);
app.use("/api/profile", profile_router);


app.listen(port, () => console.log(`Server is listening on port ${port} 💀`))