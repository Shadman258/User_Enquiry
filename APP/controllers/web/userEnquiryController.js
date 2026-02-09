const enquiryModel=require('../../models/enquirymodel');
let enquiryInsert=(req,res)=>{
    let {sName,sEmail,sPhone,sMessage}=req.body;
    let enquiry=new enquiryModel({
        name:sName,
        email:sEmail,
        phone:sPhone,
        message:sMessage
    });
    enquiry.save().then(()=>{
        res.send({status:1,message:"Enquiry saved successfully"});
    }).catch((err)=>{
        res.send({status:0,message:"Error while saving enquiry",error:err});
    })
}
let enquiryList=async(req,res)=>{
    let enquirylist=await enquiryModel.find();
    res.status(200).json({status:1,message:"Enquiry list fetched successfully",data:enquirylist})
}
let deleteEnquiry=async(req,res)=>{
    let enquiryId=req.params.id;
    let deletedEnquiry=await enquiryModel.deleteOne({_id:enquiryId});
    res.send({status:1,message:"Enquiry deleted successfully",id:enquiryId,delRes:deletedEnquiry})
}
let enquiryUpdate=async(req,res)=>{
    let enquiryId=req.params.id;
    let {sName,sEmail,sPhone,sMessage}=req.body;
    let Updateobj={
        name:sName,
        email:sEmail,
        phone:sPhone,
        message:sMessage
    };
    let updateRes = await enquiryModel.updateOne({ _id: enquiryId }, { $set: Updateobj });
    res.send({status:1,message:"Enquiry updated successfully",updateRes})

}
module.exports={enquiryInsert,enquiryList,deleteEnquiry,enquiryUpdate}