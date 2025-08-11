const mongoose=require("mongoose")

exports.db=async ()=>{
  try{
    await mongoose.connect(process.env.MONGO_URL)
    console.log("connexion reussi avec sucée")
  }catch{
    console.log("echec de connexion")
  }

}

