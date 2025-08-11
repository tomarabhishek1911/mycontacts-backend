const getContacts = async (req,res) =>{
    res.status(200).json({message: "Get all contacts"});
}
const createContact = async (req,res) =>{
    console.log("The requested body is :",req.body);
    const {name, email, phone} = req.body;
    if(!name || !email || !phone){
        res.status(400);
        throw new Error("All fields are mandatory !");
    }
    res.status(201).json({message: "Create contact"});
}
const getContact = async (req,res) =>{
    res.status(201).json({message: `Get contact for ${req.params.id}`});
};
const updateContact = async (req,res)=>{
    res.status(200).json({message: `Update contact for ${req.params.id}`});
};
const deleteContact = async (req,res)=>{
    res.status(200).json({message: `Delete contact for ${req.params.id}`});
};

module.exports = {getContact,createContact,getContacts, updateContact, deleteContact};