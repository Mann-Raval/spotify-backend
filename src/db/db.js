const mongoose = require('mongoose');

async function connectDB() {
    console.log("ACTUAL URI:", process.env.MONGODB_URI);
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("MongoDB connected");
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
}


module.exports = connectDB;