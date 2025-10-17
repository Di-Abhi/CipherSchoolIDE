const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./db/db');
const projectRoutes = require('./routes/projectRoutes');

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/projects', projectRoutes);


app.listen(3000,()=>{
    console.log("Server is running on port 3000");
})
