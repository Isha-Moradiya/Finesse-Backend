const { Schema, model, default: mongoose } = require("mongoose");

const menuSchema = new Schema(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: String, required: true },
    rating: { type: String, required: true, min: 0, max: 5, default: 5 },
    image: { data: Buffer, contentType: String },
    category: {
      type: mongoose.ObjectId,
      ref: "Category",
      required: true,
    },
    quantity: { type: Number, required: true },
    shipping: { type: Boolean },
  },
  { timestamps: true }
);

const Menu = new model("Menu", menuSchema);
module.exports = Menu;
