import jwt from "jsonwebtoken"

export class AuthMiddleware{
    constructor(AuthService){
        this.AuthService = AuthService
    }
    async authenticate(req, res, next){
        //validate the token, respond if it is invalid
        let token = req.headers.authorization?.split(" ")[1]
        
        console.log("HEADER: ", req.headers.authorization)
        console.log("REFRESH TOKEN: ", token)

        console.log(
            "DECODED:",
            jwt.decode(token)
        )

        if(!token){
            console.log("well this is awkward...")
            return res.status(401).json({
                message: "Invalid access token"
            })
        }

        //validate the user, respond if it is invalid, with the reason it is invalid
        try{
            console.log(token)
            req.user = await this.AuthService.authenticate(token)

            console.log("ITS WORKING!")
            //go to the controller
            next()
        }
        catch(error){
            console.log("OH NO!!!!")
            return res.status(401).json({
                message: error.message
            })
        }
    }
}