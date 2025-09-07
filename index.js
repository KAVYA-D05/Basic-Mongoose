// Mongoose load from library
const mongoose=require('mongoose');
//lets connect the moongose
mongoose.connect("mongodb://localhost:27017/testdb")

.then(async()=>{
    const Person= mongoose.model("Person",{name:String,age:Number},"person");

    await Person.create({name:"Kavya",age:19});
    await Person.create({name:"Roja",age:4});
    await Person.create({name: "Dhanush",age:27})

    console.log(" Persons Inserted.");

   {/*} //read
    const allpeople=await Person.find();
    console.log("All People:",allpeople);

    //update
    await Person.updateOne({name:"Kavya"},{age:90});
    console.log("Kavya age updated to 90.")
    
    //delete
    await Person.deleteOne({name:"Dhanush"});
    console.log("Dhanush deleted successfully")*/}



//youngest
const young=await Person.find().sort({age:1}).limit(1)
console.log("youngest:",young);

    await mongoose.disconnect();
})
.catch(err => console.error(err));