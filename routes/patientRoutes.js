const express = require("express");
const { body, validationResult } = require("express-validator");
const Patient = require("../models/Patient");

const router = express.Router();

router.post("/",
[
    body("name").notEmpty(),
    body("age").isInt({ min: 0 }),
    body("gender").notEmpty(),
    body("contact").notEmpty()
],
async (req, res, next) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json(errors.array());
        }

        const patient = new Patient(req.body);
        await patient.save();
        res.status(201).json(patient);
    } catch (err) {
        next(err);
    }
});

router.get("/", async (req, res, next) => {
    try {
        const patients = await Patient.find();
        res.json(patients);
    } catch (err) {
        next(err);
    }
});

module.exports = router;
