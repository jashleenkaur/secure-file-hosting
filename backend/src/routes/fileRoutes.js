// backend/src/routes/fileRoutes.js
// ROUTES responsible for handling file actions such as upload, list, download, and delete

const express = require("express");
const router = express.Router();

const upload = require("../middleware/uploadMiddleware");
const authMiddleware = require("../middleware/authMiddleware");
const fileController = require("../controllers/fileController");

// POST /api/upload  (auth required)
// Accepts a file (key "file") and a "privacy" field ("public" / "private")
router.post(
  "/upload",
  authMiddleware,
  upload.single("file"),
  fileController.uploadFile
);

// GET /api/public-files   (no auth)
// Returns all public files for the Downloads page
router.get("/public-files", fileController.listPublicFiles);

// GET /api/my-files   (auth required)
// Returns files uploaded by the current user
router.get("/my-files", authMiddleware, fileController.listMyFiles);

// GET /api/files/:id/download   (public OR private via shareable link)
router.get("/files/:id/download", fileController.downloadFile);

// DELETE /api/files/:id   (auth required, owner only)
router.delete(
  "/files/:id",
  authMiddleware,
  fileController.deleteFile
);

module.exports = router;

