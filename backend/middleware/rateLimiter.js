import rateLimit from "../config/radis.js";

const ratelimiter = async(req, res, next)=>{
    try{
        const{success}= await rateLimit.limit("my-rate-limit");

        if(!success) return res.status(429).json({message: "Too many request, please try agein leter."})

        next();
    }catch (error) {
        console.log("Rate limit error.");
        next(error);
    }
};

export default ratelimiter;