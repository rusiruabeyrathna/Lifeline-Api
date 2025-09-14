import Contact from '../models/Contact.js';

export async function getContact(req, res, next){
    try {
        const getContact =  await Contact.find();
        return res.status(200).json(getContact);
    } catch (error) {
        console.error('Get contact failed:', error);
        return res.status(500).json({ message: 'Get contact failed', error: error.message });
    }
}

export async function postContact(req, res, next){
    try {
        const { name, contactNumber, priorityLevel } = req.body;
    
        // Create new contact
        const newContact = new Contact({
          name,
          contactNumber,
          priorityLevel,
        });
    
        // Save to DB
        const savedContact = await newContact.save();
    
        res.status(201).json({
          message: "Contact saved successfully",
          data: savedContact,
        });
      } catch (error) {
        console.error("Error saving contact:", error);
        return res.status(500).json({
          message: "Failed to save contact",
          error: error.message,
        });
      }
}