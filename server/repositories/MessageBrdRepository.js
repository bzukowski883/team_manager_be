import MongoRepository from "./MongoRepository.js"

export default class MessageBrdRepository extends MongoRepository{
    //inherits from universal db
    constructor(db){
        super(db, "msgboard")
    }
}