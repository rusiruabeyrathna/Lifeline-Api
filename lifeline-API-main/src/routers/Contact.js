import express from 'express';
import * as ContactController from '../controllers/Contact.js';

const router = express.Router();

router.get('/', ContactController.getContact);
router.post('/', ContactController.postContact);

export default router;