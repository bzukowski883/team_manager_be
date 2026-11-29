import { WebSocketServer } from "ws";

export default class WebSocketService {

    //new websocket object is defined
    constructor(server) {
        this.wss = new WebSocketServer({ server });

        this.wss.on(
            "connection",
            this.handleConnection.bind(this)
        );
    }

    //attach the following event listeners
    handleConnection(socket) {
        console.log("client connected");

        //welcome message
        socket.send(JSON.stringify({
            type: "welcome",
            message: "connected"
        }));

        //any time a message is recieved
        socket.on(
            "message",
            this.handleMessage.bind(this, socket)
        );

        //when the client disconnects
        socket.on(
            "close",
            this.handleClose.bind(this, socket)
        );

        //on error
        socket.on(
            "error",
            this.handleError.bind(this)
        );
    }

    //sends a message with the type and data
    sendMessage(socket, type, data) {
        const message = JSON.parse(data);

        console.log("received:", message);

        socket.send(JSON.stringify({    
            type: type,
            payload: message
        }));
    }
    
    //sends a message to ALL connected clients
    broadcastMessage(type, data) {
        this.wss.clients.forEach(socket => {
            socket.send(JSON.stringify({
                type,
                data
            }));
        });
    }

    //switch statment to determine what to do with any incomming messages
    handleMessage(socket, data){
        let message = JSON.parse(data)

        switch (message.type){

        }
    }

    handleClose(socket, code, reason) {
        console.log("Closed:", code, reason.toString());
    }
    

    handleError(err) {
        console.error(err);
    }
}