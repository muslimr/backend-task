export const about = async(req,res) => {
    return res.status(200).json({
        success:true,
        message:"this is about route!"
    })
}

export const contact = async(req,res) => {
    const {name,email} = req.body;
    if(!name || !email){
        return res.status(400).json({
            success:false,
            message:"invalid input!"
        })
    }

    return res.status(200).json({
        success:true,
        response:`hello ${name}, your email is ${email}`
    })

}

