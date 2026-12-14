import MongoRepository from "./MongoRepository.js"

export default class ChannelsRepository extends MongoRepository{
  //inherits from universal db
  constructor(db){
    super(db, "channels")
  }
  
  async DemoData() {
    return [
      {
        id: "0001",
        displayName: "General"
      },
      {
        id: "0002",
        displayName: "Issues"
      },
      {
        id: "0003",
        displayName: "Off Topic"
      }
    ]   
  }
}