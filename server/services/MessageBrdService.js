export default class MessageBrdService{
  constructor(MessageBrdRepository, ChannelsRepository, WSService){
    this.MessageBrdRepository = MessageBrdRepository
    this.ChannelsRepository = ChannelsRepository
    this.WSService = WSService
  }
  
  async getMessages(ChannelID){
    return await this.MessageBrdRepository.TestData(ChannelID);
    return await this.MessageBrdRepository.findAllByChannel(ChannelID);
  }

  async getChannels(){
    return this.ChannelsRepository.DemoData();
  }
}