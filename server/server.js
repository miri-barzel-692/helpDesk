import 'dotenv/config';
import mongoConnect from './dal/mongoConnect.js';
import app from './app.js';

await mongoConnect();


app.listen(process.env.PORT, (error)=>{
  if (error) throw error;
  console.log(`Server is running on port ${process.env.PORT}`);  
});