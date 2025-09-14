import express from 'express';
import dotenv from "dotenv";
import mongoose from 'mongoose';
import cors from 'cors';
import { WebSocketServer } from "ws";
import SOSRouter from './routers/SOS.js';
import ContactRouter from './routers/Contact.js';
import AuthRouter from './routers/Auth.js';
import HealthData from "./models/HealthData.js";
import job from "./config/cron.js";

dotenv.config();
const PORT = process.env.PORT || 5000;
const app = express();

if(process.env.NODE_ENV==="production")job.start();

//middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//routers
app.use('/auth', AuthRouter);
app.use('/SOS', SOSRouter);
app.use('/contact', ContactRouter);

app.get('/', (req, res) => {
    res.send("It's working 🚀");
});


app.get('/iot-data', async (req, res) => {
  try {
      // Fetch the latest document based on createdAt descending
      const latestData = await HealthData.findOne().sort({ createdAt: -1 });

      if (!latestData) {
          return res.status(404).json({ message: 'No IoT data found' });
      }

      res.status(200).json({
          heartRate: latestData.heartRate,
          oxygenLevel: latestData.oxygenLevel,
          timestamp: latestData.createdAt   
      });
  } catch (error) {
      console.error('Get IoT data failed:', error);
      return res.status(500).json({ message: 'Get IoT data failed', error: error.message });
  }
});



import http from "http";
const server = http.createServer(app);

const wss = new WebSocketServer({ server });

wss.on("connection", (ws) => {
    console.log("🔗 IoT Device Connected");
  
    ws.on("message", async (message) => {
      try {
        const data = JSON.parse(message.toString());
        const deviceId = data.deviceId ?? "device-1";  // optional deviceId
        const heartRate = Number(data.heartRate);
        const oxygenLevel = Number(data.oxygenLevel);
  
        if (Number.isNaN(heartRate) || Number.isNaN(oxygenLevel)) {
          ws.send(JSON.stringify({
            success: false,
            error: "Invalid data: heartRate and oxygenLevel must be numbers"
          }));
          return;
        }
  
        const newRecord = new HealthData({
          deviceId,
          heartRate,
          oxygenLevel,
          timestamp: new Date(),
        });
  
        await newRecord.save();
  
        console.log("New data saved:", newRecord);
        ws.send(JSON.stringify({
          success: true,
          message: "New record added",
          data: newRecord
        }));
  
      } catch (err) {
        console.error("Error processing IoT message:", err);
        ws.send(JSON.stringify({
          success: false,
          error: err.message
        }));
      }
    });
  
    ws.on("close", () => {
      console.log("IoT Device Disconnected");
    });
  });


const mongoUrl = 'mongodb+srv://kavishajayasingha90_db_user:B6DqWKQnEz4BNF1H@cluster0.movl29i.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0';
mongoose.connect(mongoUrl)
 .then(() => server.listen(PORT, () => {
    console.log("Database connected successfully");
    console.log("Server is running on PORT:", PORT);
 }))
 .catch((err) => console.error("MongoDB connection failed:", err.message));
