const mongoose = require("mongoose");

const requestSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    rg: {
      type: String,
      required: true,
      trim: true,
    },
    city: {
      type: String,
      required: true,
      trim: true,
    },
    neighborhood: {
      type: String,
      required: true,
      trim: true,
    },
    university: {
      type: String,
      required: true,
      trim: true,
    },
    shift: {
      type: String,
      enum: ["manha", "noite", "fim_semana"],
      required: true,
    },
    enrollmentProof: {
      type: String,
      required: true,
    },
    identityDocument: {
      type: String,
      required: true,
    },
    voterTitle: {
      type: String,
      required: true,
    },
    photo: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ["pendente", "aprovado", "recusado"],
      default: "pendente",
    },
    rejectionReason: {
      type: String,
      default: null,
    },
    year: {
      type: Number,
      default: () => new Date().getFullYear(),
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Request", requestSchema);
