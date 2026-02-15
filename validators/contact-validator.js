const { z } = require("zod");

const contactSchema = z.object({
  username: z
    .string({ required_error: "Username is required" })
    .trim()
    .min(3, { message: "Username has atleast 3 characters." })
    .max(255, { message: "Username has at most 255 characters" }),
  phone: z
    .string({ required_error: "Phone is required" })
    .trim()
    .min(10, { message: "Phone must be at least 10 characters long" })
    .max(12, { message: "Phone must be at most 12 characters long" }),
  email: z
    .string({ required_error: "Email is required" })
    .email({ message: "Email is invalid" })
    .trim()
    .min(6, { message: "Email has atleast 6 characters." })
    .max(255, { message: "Email has at most 255 characters" }),
  message: z
    .string({ required_error: "Message is required" })
    .trim()
    .min(10, { message: "Message written in minimum 10 words." })
    .max(100, { message: "Message written in maximum 100 words." }),
});

module.exports = contactSchema;
