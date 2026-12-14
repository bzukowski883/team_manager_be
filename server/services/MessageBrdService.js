export default class MessageBrdService{
  constructor(MessageBrdRepository, ChannelsRepository, WSService){
    this.MessageBrdRepository = MessageBrdRepository
    this.ChannelsRepository = ChannelsRepository
    this.WSService = WSService
  }
  
  async getMessages(ChannelID){
    return await this.MessageBrdRepository.findAllByChannel(ChannelID);
  }

  async getChannels(){
    return this.ChannelsRepository.DemoData();
  }

  async createMessage(message){
    const response = await this.MessageBrdRepository.create(message);

    console.log(`create new message: responce:------------------------------------------------------------------------------------\n`, 
      response, `\n-----------------------------------------------------------------------------------------------------------------`);

    // if the creation is accepted and goes through then the websockets will update all users
    if (response.id){
      this.WSService.broadcastMessage("messageCreated", response);
    }
    
    return response
  }

  async deleteMessage(id) {
    const response = await this.MessageBrdRepository.deleteById(id)

    //if the deletion is accepted and goes through then the websockets will update all users
    if (response.acknowledged){
      this.WSService.broadcastMessage("messageDeleted", id)  
    }

    return response  
  }
}