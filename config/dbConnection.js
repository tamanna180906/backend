const mongoose=require("mongoose")




let dbConnection=()=>{
    return mongoose.connect(`mongodb+srv://${process.env.MONGODB_USERNAME}:${process.env.MONGODB_PASSWORD}@cluster0.2fdaen9.mongodb.net/${process.env.MONGODB_DBNAME}?appName=Cluster0`).then(()=>{
        console.log("database connected");
        
    }).catch((err)=>{
        console.log("database connected err:",err);
        
    })
}

module.exports=dbConnection