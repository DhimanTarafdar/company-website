import mongoose from "mongoose";

const ContactSchema = new mongoose.Schema(
    {
        fullName: { type: String, required: true },
        email: { type: String, required: true },
        mobile: { type: String, required: true },
        message: { type: String, required: true },
        status: {
            type: String,
            enum: ['checked', 'unchecked'],
            default: "unchecked"
        },
    },
    { timestamps: true }
);

const Contact = mongoose.models.Contact || mongoose.model("Contact", ContactSchema);

export default Contact;
