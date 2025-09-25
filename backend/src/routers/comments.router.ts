import { Router } from "express";
import { create_comment, delete_my_comment, get_accepted_comments } from "../controllers/comment.controller";
import { authentication } from "../validation/authentication";
import { apiLimiter } from "../validation/rate.limit";
const comment_router = Router();

comment_router.post("/create", apiLimiter, authentication, create_comment);
comment_router.get("/list", apiLimiter, get_accepted_comments);
comment_router.delete("/delete/:id", apiLimiter, authentication, delete_my_comment);

export default comment_router;