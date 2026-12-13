import MongoRepository from "./MongoRepository.js"

export default class MessageBrdRepository extends MongoRepository{
    //inherits from universal db
    constructor(db){
        super(db, "msgboard")
    }

    async findAllByChannel(ChannelID) {
        let items = await this.db
            .collection(this.collection)
            .find({ channelID: ChannelID })
            .toArray();
    
        const formatteditems = items.map(({ _id, ...item }) => ({
            id: _id.toString(),
            ...item
            }));
        return formatteditems
    }

    // simulates using the database without using it.
    async TestData(ChannelID) {
    switch (ChannelID) {
        case "0001":
            return [
                {
                    id: "8832190",
                    channelID: "0001",
                    date: "",
                    message: "a first message! eeeeee"
                },
                {
                    id: "54i9231",
                    channelID: "0001",
                    date: "",
                    message: "a diffrent message?!?!"
                },
                {
                    id: "523dsra",
                    channelID: "0001",
                    date: "",
                    message: "another message!"
                },
                {
                    id: "542179603",
                    channelID: "0001",
                    date: "",
                    message: "a fourth message!"
                },
            ]
        case "0002":
            return [
                {
                    id: "71832943",
                    channelID: "0002",
                    date: "",
                    message: "Wow look a message"
                },
            ]
        default:
            return []
        }
    }
}