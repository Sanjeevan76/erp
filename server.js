 import express from 'express'
import mongoose from 'mongoose';
import collegeRoutes from "./routes/collegeRoutes.js";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// app.set('view engine', 'ejs');
// app.set('views', './views');
mongoose.connect(
    "mongodb://localhost:27017/",
{
     dbName:"ERP_DATA"
}
).then(()=>{console.log("mongodb connected")}).catch((err)=>{console.log(err)})
 
app.use("/collegeDetails", collegeRoutes);


const port = 1000;
app.listen(port,()=>console.log(`server is running on port ${port}`))