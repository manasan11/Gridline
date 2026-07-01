require("dotenv").config();
const connectDB = require("./config/db");
const app = require("./app");
connectDB()
const PORT = process.env.PORT ;
app.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`);
}   )