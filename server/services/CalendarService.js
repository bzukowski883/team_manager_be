export default class CalendarService{
    constructor(CalendarRepository, WSService){
        this.CalendarRepository = CalendarRepository
        this.WSService = WSService
    }

    async getEvents(){
        return this.CalendarRepository.findAll();
    }

    async getEventById(id){
        const event = await this.CalendarRepository.findById(id);

        //if item doesn't exist then return 404 error
        if(!event) {
            const error = new Error("Event not found");
            error.status = 404;
            throw error;
        }

        return event;
    }

    async createEvent(event){
        const response = await this.CalendarRepository.create(event)

        //if the creation is accepted and goes through then the websockets will update all users
        if (response.id){
            this.WSService.broadcastMessage("calendarEventCreated", response)
        }

        return response
    }

    async updateEvent(event){
        const response = await this.CalendarRepository.updateById(event)

        //if the creation is accepted and goes through then the websockets will update all users
        if (response.acknowledged){
            this.WSService.broadcastMessage("calendarEventUpdated", event)
        }

        return response
    }

    async deleteEvent(id){
        const response = await this.CalendarRepository.deleteById(id)

        //if the creation is accepted and goes through then the websockets will update all users
        if (response.acknowledged){
            this.WSService.broadcastMessage("calendarEventDeleted", id)
        }

        return response
    }
}