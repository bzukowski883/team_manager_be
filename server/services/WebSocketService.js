import { WebSocketServer } from "ws";

export class WebSocketService {

    constructor(server) {
        this.wss = new WebSocketServer({ server });

        this.wss.on(
            "connection",
            this.handleConnection.bind(this)
        );
    }

    handleConnection(socket) {
        console.log("client connected");

        socket.send(JSON.stringify({
            type: "welcome",
            message: "connected"
        }));

        socket.on(
            "message",
            this.handleMessage.bind(this, socket)
        );

        socket.on(
            "close",
            this.handleClose.bind(this, socket)
        );

        socket.on(
            "error",
            this.handleError.bind(this)
        );
    }

    sendMessage(socket, type, data) {
        const message = JSON.parse(data);

        console.log("received:", message);

        socket.send(JSON.stringify({    
            type: type,
            payload: message
        }));
    }
    
    broadcastMessage(type, payload) {
        this.wss.clients.forEach(socket => {
            socket.send(JSON.stringify({
                type,
                payload
            }));
        });
    }

    handleClose(socket) {
        console.log("client disconnected");
    }

    handleError(err) {
        console.error(err);
    }
}