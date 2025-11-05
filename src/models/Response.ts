import mongoose, { Schema } from "mongoose";

const ResponseSchema = new Schema({
  user: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  text: {
    type: String,
    required: true,
  },
  date: {
    type: Date,
    default: Date.now,
  },
  analysisType: {
    type: String,
    enum: ["email", "sms"],
    required: true,
  },
  result: {
    type: String,
    enum: ["Phishing", "Legitimate"],
    required: true,
  },
  confidence: {
    type: Number,
    required: true,
  },
});

const Response =
  mongoose.models.Response || mongoose.model("Response", ResponseSchema);
export default Response;
