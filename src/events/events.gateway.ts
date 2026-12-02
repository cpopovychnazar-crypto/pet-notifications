
import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets';

import { Server, Socket } from 'socket.io';

@WebSocketGateway({
  cors: {
    origin: '*',
  },
})
export class EventsGateway
  implements OnGatewayConnection, OnGatewayDisconnect
{
  @WebSocketServer()
  server: Server;

  handleConnection(client: Socket) {
    console.log(`Client connected: ${client.id}`);
  }

  handleDisconnect(client: Socket) {
    console.log(`Client disconnected: ${client.id}`);
  }

  @SubscribeMessage('ping')
  handlePing(@ConnectedSocket() client: Socket) {
    const data = {
      message: 'pong',
      timestamp: new Date().toISOString(),
    };

    client.emit('pong', data);

    return data;
  }

  @SubscribeMessage('broadcastNotification')
  handleBroadcastNotification(
    @MessageBody() message: string,
  ) {
    const data = {
      message,
      timestamp: new Date().toISOString(),
    };

    this.server.emit('globalAlert', data);

    console.log('Global notification:', data);

    return data;
  }
}
