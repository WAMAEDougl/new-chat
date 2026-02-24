import { 
  OnGatewayConnection, 
  OnGatewayDisconnect, 
  SubscribeMessage, 
  WebSocketGateway, 
  WebSocketServer,
  ConnectedSocket,
  MessageBody, 
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io'; // ← Socket missing, wrong Server

@WebSocketGateway({ cors: { origin: '*' } })
export class ChatGateway implements OnGatewayConnection, OnGatewayDisconnect {

  @WebSocketServer()
  server: Server;  // the Socket.IO server instance

  // Called automatically when a client connects
  handleConnection(client: Socket) {
    console.log(`Client connected: ${client.id}`);
  }

  // Called automatically when a client disconnects
  handleDisconnect(client: Socket) {
    console.log(`Client disconnected: ${client.id}`);
  }

  // Listen for 'join_room' event from client
  @SubscribeMessage('join_room')
  handleJoinRoom(@ConnectedSocket() client: Socket, @MessageBody() data: { room: string }) {
    client.join(data.room);
    const systemMessage = { user: 'System', message: `User joined room ${data.room}` };
    this.server.to(data.room).emit('new_message', systemMessage);
  }

  // Listen for 'send_message' event
  @SubscribeMessage('send_message')
  handleMessage(@ConnectedSocket() client: Socket, @MessageBody() data: { room: string; message: string; user: string }) {
    const message = { user: data.user, message: data.message };
    this.server.to(data.room).emit('new_message', message);
  }
}