import { Router } from "express";
import { create_comment, get_all_comments } from "../controllers/comment.controller";
import { authentication } from "../validation/authentication";
const comment_router = Router();

comment_router.post("/create",authentication, create_comment);
comment_router.get("/list", get_all_comments);

export default comment_router;