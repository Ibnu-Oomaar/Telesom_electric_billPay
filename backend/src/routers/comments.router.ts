import { Router } from "express";
import { create_comment, delete_my_comment, get_accepted_comments } from "../controllers/comment.controller";
import { authentication } from "../validation/authentication";
const comment_router = Router();

comment_router.post("/create",authentication, create_comment);
comment_router.get("/list", get_accepted_comments);
comment_router.delete("/delete/:id", authentication, delete_my_comment);

export default comment_router;