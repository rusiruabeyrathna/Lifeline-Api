import mongoose from "mongoose";

const healthDataSchema = new mongoose.Schema({
  heartRate: Number,
  oxygenLevel: Number,
}, { timestamps: true }); 

export default mongoose.model("HealthData", healthDataSchema);
