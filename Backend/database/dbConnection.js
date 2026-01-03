import mongoose from "mongoose";
 
 export const dbConnection = () =>{
    mongoose.connect("mongodb+srv://diwakartiwari:35IIH1nGcsnkupRl@cluster0.zypbs1q.mongodb.net/?retryWrites=true", {
        dbName:"HOTEL"
    })
    .then(() => {
        console.log("connected to database successfully");
    })
    .catch ((error) =>{
        console.log(`Error while connecting to datbase ${error}`)
    });
}

