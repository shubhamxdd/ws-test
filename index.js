import { WebSocketServer, WebSocket } from "ws";

const wss = new WebSocketServer({ port: 8080 });

// connection event
wss.on("connection", (socket,request)=>{
    // socket variable contains data about the websocket connection
    // request variable contains the data of http request
    // console.log("Client connected");
    const clientIp = request.socket.remoteAddress;

    socket.on("message",(rawData)=>{
        // const message = rawData.toString();
        // console.log({rawData});
        const inpJson = JSON.parse(rawData);
        console.log(`User: ${inpJson.user} == Message = ${inpJson.message}`);
        const message = (`User: ${inpJson.user} == ${inpJson.message}`);

        // 4 states, connectiong ,open, closing, closed
        wss.clients.forEach((client)=>{
            if(client.readyState === WebSocket.OPEN) client.send(`Server broadcast: ${message}`);
            // if(client.readyState === 1) client.send(`Server broadcast: ${message}`);
        })
    })

    socket.on("error",(e)=>{
        console.log(`Error: On IP ${clientIp} - ${e}`);
    })

    socket.on("close",()=>{
        console.log(`Client with IP ${clientIp} disconnected`);
    })
})

console.log("Websocket server is running on port ws://localhost:8080");