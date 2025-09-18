import express from 'express';
import cors from 'cors';
import 'dotenv/config'
import connectDB from './config/mongodb.js'
import connectCloudinary from './config/cloundinary.js';
import admineRouter from './routes/adminRoute.js';
 
const app = express();
const port = process.env.PORT || 4000;
  connectDB()
  connectCloudinary()

// Middleware
app.use(express.json());
app.use(cors());

//api endpint 
app.use('/api/admine',admineRouter)


// API Route
app.get('/', (req, res) => {
       res.send('API WORKING great 3 ');
});

// Start server
app.listen(port, () => console.log("Server started on port", port));
