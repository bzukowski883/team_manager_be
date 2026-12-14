export default class CalendarService{
    constructor(CalendarRepository, MessageBrdService, WSService){
        this.CalendarRepository = CalendarRepository
        this.MessageBrdService = MessageBrdService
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
        // Create a Date object from the ISO string
        const date = new Date(event.startDate);

        // Format as "December 16th, 2026"
        const formatted = date.toLocaleString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric"
        });

        const response = await this.CalendarRepository.create(event)
        const response2 = await this.MessageBrdService.createMessage({user: "ALERTS", channelID: "0001", date: new Date().toISOString(), message:`A new Event "${event.title}" was created by ${event.displayName} taking place on ${formatted} at ${event.startTime} and ending at ${event.endTime}`})

        //if the creation is accepted and goes through then the websockets will update all users
        if (response.id){
            this.WSService.broadcastMessage("calendarEventCreated", response)
        }

        return response
    }

    async updateEvent(event){
        const response = await this.CalendarRepository.updateById(event)

        //if the creation is accepted and goes through then the websockets will update all users
        if (response){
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