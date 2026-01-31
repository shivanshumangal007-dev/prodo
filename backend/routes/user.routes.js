
import express from "express";
const router = express.Router();

import {
  loginUser,
  registerUser,
  profileUser,
  logout,
} from "../controllers/user.controller.js";

import { AuthUser, bookAuth } from "../middleware/auth.middleware.js";
import { createEntry, editEntry, journalIsLockedHandlers, veiwBook } from "../controllers/books.controller.js";

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/profile",AuthUser, profileUser);
router.post("/journal/unlock/:bookID", AuthUser, journalIsLockedHandlers);
router.get("/book/view/:bookID", AuthUser, bookAuth, veiwBook);
router.put("/book/edit/:bookID/:entryID", AuthUser, bookAuth, editEntry);
router.post("/book/createEntry/:bookID", AuthUser, bookAuth, createEntry);
router.post("/logout", AuthUser, logout);

export default router;