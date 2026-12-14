export default class MessageBrdController{
  constructor(MessageBrdService){
    this.MessageBrdService = MessageBrdService;
  }

  getChannels = async (req, res) => {
    try{
      const channels = await this.MessageBrdService.getChannels(req.params.body);
      // console.log("GARY PRINT: channels:\n", channels)

      res.status(200).json(channels);
    } catch(err) {
      console.log(`CHANNELS ERROR: ${err}`);
      res.status(500).json({
        error: err.message
      });
    }
  }

  getMessages = async (req, res, next) => {
    // console.log(`GARY PRINT: getChannels(): `);
    // console.log(`req.body               `, req.body);
    // console.log(`req.params.ChannelID:  `, req.body.ChannelID);
    try{
      const messages = await this.MessageBrdService.getMessages(req.body.ChannelID);
      
      // console.log(`Gary Print: getMessages:`, messages);
      res.status(200).json(messages);
    }catch(err){
      next(err);
    }
  };

  createMessage = async (req, res) => {
    try {
      console.log(`GARY: req I use: ${req.body}`);
      const message = req.body;
      const confirmation = await this.MessageBrdService.createMessage(message);
      res.status(200).json(confirmation);
    } catch (err) {
      console.log(err);
      res.status(500).json({
        error: err.message
      });
    }
  }

  deleteMessage = async (req, res) => {
    try {
      console.log(`GARY: req I use: ${req.body}`);
      const id = req.body;
      const confirmation = await this.MessageBrdService.deleteMessage(id);
      res.status(200).json(confirmation);
    } catch(err) {
      console.log(err);
      res.status(500).json({
        error: err.message
      });
    }
  }
}