import {
  WebSocketGateway as WSGateway,
  WebSocketServer,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { Logger } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

@WSGateway({
  cors: {
    origin: '*',
  },
})
export class WebSocketGateway
  implements OnGatewayConnection, OnGatewayDisconnect
{
  @WebSocketServer()
  server: Server;

  private readonly logger = new Logger(WebSocketGateway.name);
  private connectedUsers = new Map<string, string>(); // socketId -> userId

  constructor(private jwtService: JwtService) {}

  async handleConnection(client: Socket) {
    try {
      const token =
        client.handshake.auth.token ||
        client.handshake.headers.authorization?.replace('Bearer ', '');

      if (token) {
        const payload = this.jwtService.verify(token);
        this.connectedUsers.set(client.id, payload.sub);
        this.logger.log(
          `User ${payload.sub} connected with socket ${client.id}`,
        );

        // Join user to their personal room
        client.join(`user:${payload.sub}`);
      } else {
        this.logger.log(`Anonymous user connected with socket ${client.id}`);
      }
    } catch (error) {
      this.logger.error('Invalid token for WebSocket connection', error);
      client.disconnect();
    }
  }

  handleDisconnect(client: Socket) {
    const userId = this.connectedUsers.get(client.id);
    if (userId) {
      this.logger.log(`User ${userId} disconnected`);
      this.connectedUsers.delete(client.id);
    } else {
      this.logger.log(`Anonymous user disconnected`);
    }
  }

  @SubscribeMessage('join_room')
  handleJoinRoom(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { room: string },
  ) {
    client.join(data.room);
    this.logger.log(`Socket ${client.id} joined room ${data.room}`);
    return { event: 'joined_room', room: data.room };
  }

  @SubscribeMessage('leave_room')
  handleLeaveRoom(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { room: string },
  ) {
    client.leave(data.room);
    this.logger.log(`Socket ${client.id} left room ${data.room}`);
    return { event: 'left_room', room: data.room };
  }

  @SubscribeMessage('send_message')
  handleMessage(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { room: string; message: string },
  ) {
    // Broadcast message to all clients in the room
    this.server.to(data.room).emit('new_message', {
      socketId: client.id,
      message: data.message,
      timestamp: new Date().toISOString(),
    });
  }

  // Method to send notification to specific user
  sendNotificationToUser(userId: string, notification: any) {
    this.server.to(`user:${userId}`).emit('notification', notification);
  }

  // Method to broadcast to all connected users
  broadcastToAll(event: string, data: any) {
    this.server.emit(event, data);
  }

  // Method to send to specific room
  sendToRoom(room: string, event: string, data: any) {
    this.server.to(room).emit(event, data);
  }
}
