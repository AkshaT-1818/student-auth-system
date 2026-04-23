const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const cors = require("cors");
const dotenv = require("dotenv");

const Student = require("./models/Student");
const auth = require("./middleware/auth");

// ✅ NEW IMPORT
const Grievance = require("./models/Grievance");

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

/*
========================
AUTH APIs
========================
*/

// REGISTER
app.post("/api/register", async (req, res) => {
    try {
        const { name, email, password, course } = req.body;

        let student = await Student.findOne({ email });

        if (student) {
            return res.status(400).json({
                message: "Email already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        student = new Student({
            name,
            email,
            password: hashedPassword,
            course
        });

        await student.save();

        res.json({
            message: "Student Registered Successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// LOGIN
app.post("/api/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        const student = await Student.findOne({ email });

        if (!student) {
            return res.status(400).json({
                message: "Invalid Credentials"
            });
        }

        const isMatch = await bcrypt.compare(password, student.password);

        if (!isMatch) {
            return res.status(400).json({
                message: "Invalid Credentials"
            });
        }

        const token = jwt.sign(
            { id: student._id },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.json({
            token,
            student
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

/*
========================
STUDENT UPDATE APIs
========================
*/

// UPDATE PASSWORD
app.put("/api/update-password", auth, async (req, res) => {
    try {
        const { oldPassword, newPassword } = req.body;

        const student = await Student.findById(req.student.id);

        const isMatch = await bcrypt.compare(oldPassword, student.password);

        if (!isMatch) {
            return res.status(400).json({
                message: "Old password incorrect"
            });
        }

        student.password = await bcrypt.hash(newPassword, 10);

        await student.save();

        res.json({
            message: "Password Updated Successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// UPDATE COURSE
app.put("/api/update-course", auth, async (req, res) => {
    try {
        const { course } = req.body;

        const student = await Student.findById(req.student.id);

        student.course = course;

        await student.save();

        res.json({
            message: "Course Updated Successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

/*
========================
GRIEVANCE APIs
========================
*/

// CREATE
app.post("/api/grievances", auth, async (req, res) => {
    try {
        const grievance = await Grievance.create({
            ...req.body,
            userId: req.student.id
        });
        res.json(grievance);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET ALL
app.get("/api/grievances", auth, async (req, res) => {
    try {
        const data = await Grievance.find({ userId: req.student.id });
        res.json(data);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET BY ID
app.get("/api/grievances/:id", auth, async (req, res) => {
    try {
        const data = await Grievance.findById(req.params.id);
        res.json(data);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// UPDATE
app.put("/api/grievances/:id", auth, async (req, res) => {
    try {
        const data = await Grievance.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        res.json(data);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// DELETE
app.delete("/api/grievances/:id", auth, async (req, res) => {
    try {
        await Grievance.findByIdAndDelete(req.params.id);
        res.json({ message: "Deleted Successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// SEARCH
app.get("/api/grievances/search/:title", auth, async (req, res) => {
    try {
        const data = await Grievance.find({
            title: { $regex: req.params.title, $options: "i" }
        });
        res.json(data);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}`);
});