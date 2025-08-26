const mongoose = require("mongoose");
const { Student, Course } = require("./schema");

// connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/enrollmentDB")
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.log("❌ DB Connection Error:", err));

async function runTest() {
  // Create a course
  const course = await Course.create({
    title: "Full Stack Development",
    description: "Learn MERN stack in 10 weeks",
    durationWeeks: 10,
    instructor: "Kalvium Mentor"
  });

  // Create a student enrolled in the course
  const student = await Student.create({
    name: "Naja Kamal",
    email: "naja@example.com",
    courses: [course._id]
  });

  // Fetch with populated course info
  const result = await Student.findOne({ email: "naja@example.com" })
                              .populate("courses");

  console.log("Student with populated courses:\n", JSON.stringify(result, null, 2));
}

runTest();
