const express = require("express");
const { body, validationResult } = require("express-validator");
const Doctor = require("../models/Doctor");

const router = express.Router();

// CREATE Doctor
router.post("/",
[
    body("name").notEmpty().withMessage("Doctor name is required"),
    body("specialization").notEmpty().withMessage("Specialization is required"),
    body("department").notEmpty().withMessage("Department ID is required")
],
async (req, res, next) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json(errors.array());
        }

        const doctor = new Doctor(req.body);
        await doctor.save();

        res.status(201).json(doctor);
    } catch (err) {
        next(err);
    }
});

// GET All Doctors (Populate department)
router.get("/", async (req, res, next) => {
    try {
        const doctors = await Doctor.find().populate("department");
        res.json(doctors);
    } catch (err) {
        next(err);
    }
});

// DELETE Doctor
router.delete("/:id", async (req, res, next) => {
    try {
        await Doctor.findByIdAndDelete(req.params.id);
        res.json({ message: "Doctor deleted successfully" });
    } catch (err) {
        next(err);
    }
});

module.exports = router;
