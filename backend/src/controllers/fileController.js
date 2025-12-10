const path = require("path");
const fs = require("fs");

//  UPLOAD A FILE
//  This controller is called AFTER multer processes the incoming file.
//  Multer adds file information into req.file, so we check if it's there.

exports.uploadFile = (req, res) => {
  try {
    // If multer didn't receive a file, return an error
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    // If file exists, send back a success message + filename + file URL
    // URL is used by frontend to preview or download the file
    res.json({
      message: "File uploaded successfully",
      filename: req.file.filename,
      url: `/uploads/${req.file.filename}`, // Correct lowercase path
    });
  } catch (error) {
    console.error("Upload error:", error); // Helpful error log for debugging
    res.status(500).json({ message: "Server error" });
  }
};


//  LIST ALL UPLOADED FILES
//  Reads the 'uploads' folder and returns all filenames to the frontend.
//  This allows the user to see which files exist on the server.

exports.listFiles = (req, res) => {

  const uploadsDir = path.join(__dirname, "../../uploads");

  // Read all files inside the uploads folder
  fs.readdir(uploadsDir, (err, files) => {
    if (err) {
      return res.status(500).json({ message: "Unable to list files" });
    }

    // Send the list of filenames to the frontend
    res.json({ files });
  });
};


//  DELETE A SPECIFIC FILE
//  Deletes a file from the uploads directory using the filename in the URL.
//  Example request: DELETE /api/files/myphoto.png

exports.deleteFile = (req, res) => {
  // Extract filename from URL parameters
  const { filename } = req.params;

  // Build the full path of the file on the server
  const filePath = path.join(__dirname, "../../uploads", filename);

  // Delete the file from the filesystem
  fs.unlink(filePath, (err) => {
    if (err) {
      // If the file doesn't exist, return a 404
      return res.status(404).json({ message: "File not found" });
    }

    // File deleted successfully
    res.json({ message: "File deleted successfully" });
  });
};
// TEMPORARY placeholder controllers — prevents server crash
exports.listMyFiles = (req, res) => {
  res.json({ message: "listMyFiles() not implemented yet" });
};

exports.listPublicFiles = (req, res) => {
  res.json({ message: "listPublicFiles() not implemented yet" });
};

exports.downloadFile = (req, res) => {
  res.json({ message: "downloadFile() not implemented yet" });
};
