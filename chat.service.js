class ChatService {


    constructor(io) {
        this.io = io;
    }

    init() {
        console.log('ChatService initialized');
        this.io.on('connection', (socket) => {

            console.log('A user connected:', socket.id);

            socket.on('message', (msg) => {
                console.log('Message received:', msg);
                this.io.emit('message', msg);
            });

            socket.on("typing", (id) => {
                socket.broadcast.emit("typing", id);
            });

            socket.on("stop_typing", () => {
                socket.broadcast.emit("stop_typing");
            });

            socket.on("offer", (offer) => {
                socket.broadcast.emit("offer", offer);
            });

            socket.on("answer", (answer) => {
                socket.broadcast.emit("answer", answer);
            });

            socket.on("ice-candidate", (candidate) => {
                socket.broadcast.emit("ice-candidate", candidate);
            });

            socket.on('disconnect', () => {
                console.log('User disconnected:', socket.id);
            });

        });
    }
}


export default ChatService;