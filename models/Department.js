const mongoose = require("mongoose");

const departmentSchema = new mongoose.Schema({
    name: { type: String, required: true },
    floor: { type: Number, required: true }
}, { timestamps: true });

module.exports = mongoose.model("Department", departmentSchema);
