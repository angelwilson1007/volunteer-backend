const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")

const app = express()
app.use(cors())
app.use(express.json())

mongoose.connect("mongodb://Angel:Angel123@ac-r4qxi4l-shard-00-00.8gsvist.mongodb.net:27017,ac-r4qxi4l-shard-00-01.8gsvist.mongodb.net:27017,ac-r4qxi4l-shard-00-02.8gsvist.mongodb.net:27017/volunteerdb?ssl=true&replicaSet=atlas-13nu6s-shard-0&authSource=admin&appName=Cluster0").then(
    () => {
        console.log("mongodb connected")
    }
).catch(
    (error) => {
        console.log(error)
    }
)

const volunteer = mongoose.model("volunteers", new mongoose.Schema(
    {
        volunteerId: String,
        fullName: String,
        email: String,
        phone: String,
        dateOfBirth: String,
        gender: String,
        bloodGroup: String,
        department: String,
        yearOfStudy: String,
        campName: String,
        address: String,
        hoursCompleted: Number,
        unitNumber: String
    }
))

app.post("/add-volunteer", async (req, res) => {
    await volunteer.create(req.body)
    res.json({ "status": "success" })
})

app.get("/view-volunteer", async (req, res) => {
    const volunteers = await volunteer.find()
    res.json(volunteers)
})

app.listen(3000, () => {
    console.log("server started")
})