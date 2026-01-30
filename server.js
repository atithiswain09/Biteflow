const app=require('./src/app');
const connectDB=require('./src/db/db');




connectDB();

app.listen(4000,()=>{
  console.log("Server is Running On Port 4000"); 
})