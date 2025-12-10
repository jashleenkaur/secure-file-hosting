const mongoose = require("mongoose");

const fileSchema = new mongoose.Schema(
  {
    originalName: { type: String, required: true }, 
    filename: { type: String, required: true },     
    path: { type: String, required: true },         
    size: { type: Number, required: true },         

    privacy: {
      type: String,
      enum: ["public", "private"],
      default: "public",
    },

    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    uploadedAt: { type: Date, default: Date.now },
  },
  { timestamps: false }
);

module.exports = mongoose.model("File", fileSchema);
