import mongoose from "mongoose";

const ContactSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    contactNumber: {
      type: String,
      required: true,
      // Removed regex, allows any number
    },
    priorityLevel: {
      type: Number,
      required: true,
      min: 1, // Priority 1 = highest
      max: 5, // Limit max priorities
    },
  },
  { timestamps: true }
);

const Contact = mongoose.model("Contact", ContactSchema);
export default Contact;
