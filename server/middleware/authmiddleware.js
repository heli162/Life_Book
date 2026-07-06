import jwt from "jsonwebtoken";

export const verifyToken = (req,res,next)=>{

    try {

        let token = req.headers.authorization;

        if(!token){
            return res.status(401).json({
                message:"No token provided"
            });
        }

        token = token.split(" ")[1];

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        req.user = decoded;

        next();

    } catch(error){

        return res.status(401).json({
            message:"Invalid Token"
        });

    }

};

export const isAdmin = (req, res, next) => {
    if (req.user.role !== "admin") {
        return res.status(403).json({
            success: false,
            message: "Access denied. Admin only."
        });
    }

    next();
};