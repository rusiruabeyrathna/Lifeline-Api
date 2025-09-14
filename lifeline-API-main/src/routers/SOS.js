import express from 'express';
import * as SOSController from '../controllers/SOS.js';

const router = express.Router();

router.get('/', SOSController.getSOS);
router.post('/', SOSController.postSOS);

export default router;