const Contact = require("../models/contact-model");

const contactForm = async (req, res) => {
  try {
    const response = req.body;
    const contactCreated = await Contact.create(response);
    res
      .status(200)
      .json({ message: "Message Delivered Successfully", contactCreated });
  } catch (error) {
    res.status(500).json({ message: "Message Not Sent" });
  }
};
module.exports = contactForm;
