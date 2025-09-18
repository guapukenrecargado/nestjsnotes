import { OnGatewayConnection, OnGatewayDisconnect } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { JwtService } from '@nestjs/jwt';
export declare class WebSocketGateway implements OnGatewayConnection, OnGatewayDisconnect {
    private jwtService;
    server: Server;
    private readonly logger;
    private connectedUsers;
    constructor(jwtService: JwtService);
    handleConnection(client: Socket): Promise<void>;
    handleDisconnect(client: Socket): void;
    handleJoinRoom(client: Socket, data: {
        room: string;
    }): {
        event: string;
        room: string;
    };
    handleLeaveRoom(client: Socket, data: {
        room: string;
    }): {
        event: string;
        room: string;
    };
    handleMessage(client: Socket, data: {
        room: string;
        message: string;
    }): void;
    sendNotificationToUser(userId: string, notification: any): void;
    broadcastToAll(event: string, data: any): void;
    sendToRoom(room: string, event: string, data: any): void;
}
