import app from './app.js';
import allRouter from './routes/all.route.js';
import errorHandler from './middlewares/errorHandler.middleware.js';
import { createServer } from 'node:http';
import { Server } from 'socket.io';
app.use('/',allRouter);
app.use(errorHandler);
const httpServer = createServer(app);
export const io = new Server(httpServer);
httpServer.listen(3000,()=>{
    console.log(`application is listening to port 3000`);
});
io.on('connection',(socket)=>{
    console.log(`client connected via socket with ID: ${socket.id}`);
    socket.on('disconnect',()=>{
        console.log(`client disconnected via socket with ID: ${socket.id}`);
    })
})