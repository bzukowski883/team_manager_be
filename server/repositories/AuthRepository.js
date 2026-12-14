import MongoRepository from "./MongoRepository.js"
import { ObjectId } from "mongodb"
export default class CalendarRepository extends MongoRepository{
    //inherits from universal db
    constructor(db){
        super(db, "auth")
    }

    async getUserByName(username){
        const user = await this.db
            .collection(this.collection)
            .findOne({"username": username})
        if (!user) return null
        const {_id, ...identity} = user

        return({ id: _id, ...identity})
    }

    async getUserById(id){
        const user = await this.db
            .collection(this.collection)
            .findOne({_id: new ObjectId(id)})
        
        const {_id, ...identity} = user

        return({ id: _id, ...identity})
    }

    async saveRefresh(userid, token=null){
        await this.db
            .collection(this.collection)
            .updateOne(
                { _id: new ObjectId(userid) },
                {
                    $set: {
                        refresh: token
                    }
                }
            );
    }

    async 
}