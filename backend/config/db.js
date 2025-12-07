import mongoose from "mongoose";


export const connectDB =async()=>{
    await mongoose.connect('mongodb+srv://maryaminam4113_db_user:LKLj4FgG3A7JSkS0@krumble1.sqobi13.mongodb.net/?retryWrites=true&w=majority&appName=Krumble1').then(()=>console.log("DB connected"))
}