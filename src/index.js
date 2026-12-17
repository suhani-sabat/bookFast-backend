import dotenv from 'dotenv';
import {app} from "./app.js"
import connectDB from "./db/index.js";

dotenv.config({
    path: "./.env"
})

connectDB()
.then(() => {
    app.listen(process.env.PORT || 8000, () => {
        console.log(`Server is running on port ${process.env.PORT || 8000}`);
    } )
})
.catch((error) => {
    console.log("Mongodb connection error! ", error)
})

// the first thing that happen when starting a server is, it searchs for the .env file 
// then it connect with the database