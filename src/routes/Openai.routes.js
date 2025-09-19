
import express from "express";
import multer from "multer";
import { uploadImage } from "../controllers/Openai.controller.js";
import { Saveimage } from "../controllers/imageController.js";

const router = express.Router();
const upload = multer({ dest: "uploads/" });



router.post("/upload", upload.single("image"), uploadImage);
router.post("/size", upload.single("image"), Saveimage);


export default router;