
const handleProfile=async (req,res)=>{
    try {
        res.json({ success: true,
             message: "User already signed in",
              user: req.user });

    } catch (error) {
        return res.status(500).json({success:false,message:'Internal Server error'})
    }
}


export {handleProfile};
