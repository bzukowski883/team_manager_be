export default class CalendarController{
    constructor(CalendarService){
        this.CalendarService = CalendarService
    }

    getExampleTwo = async (req, res) => {
        //only try here as any error down stream will report here
        try{
            const data = await this.CalendarService.getExampleThree();
            res.json(data);
        }catch(err){
            console.log(err);
            res.status(500).json({
                error: err.message
            });
        }
  };

    getEvents = async (req, res, next) => {
        try{
            const events = await this.CalendarService.getEvents();
            res.status(200).json(events);
        }catch(err){
            res.status(500).json({error: err.message});
        }
    };

    getEventById = async (req, res, next) => {
        try {
            const event = await this.CalendarService.getEventById(req.params.id);
            res.status(200).json(event);
        } catch (err) {
            res.status(500).json({error: err.message});
        }
    }

    createEvent = async (req, res) => {
        try {
            console.log(`req I use: `, req.body)
            const event = req.body
            const confirmation = await this.CalendarService.createEvent(event)
            res.status(200).json(confirmation)
        } catch (err) {
            console.log(err);
            res.status(500).json({
                error: err.message
            });
        }
    }

    updateEvent = async (req, res) => {
        try {
            console.log(`req I use: ${req.body}`)
            const event = req.body
            const confirmation = await this.CalendarService.createEvent(event)
            res.status(200).json(confirmation)
        } catch (err) {
            console.log(err);
            res.status(500).json({
                error: err.message
            });
        }
    }

    deleteEvent = async (req, res) => {
        try {
            console.log(`req I use: ${req.body}`)
            const id = req.body
            const confirmation = await this.CalendarService.createEvent(id)
            res.status(200).json(confirmation)
        } catch (err) {
            console.log(err);
            res.status(500).json({
                error: err.message
            });
        }
    }
}