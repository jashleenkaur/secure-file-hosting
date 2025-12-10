const express = require("express");
const router = express.Router();

const upload = require("../middleware/uploadMiddleware");
const fileController = require("../controllers/fileController");

// Upload a file
router.post("/upload", upload.single("file"), fileController.uploadFile);

// Get only the logged-in user's files
router.get("/my-files", fileController.listMyFiles);

// Get public/shared files
router.get("/public-files", fileController.listPublicFiles);

// Download a file
router.get("/files/:id/download", fileController.downloadFile);

// Delete a file
router.delete("/files/:id", fileController.deleteFile);

module.exports = router;
