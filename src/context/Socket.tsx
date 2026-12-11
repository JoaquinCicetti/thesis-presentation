import React from 'react';
import io from 'socket.io-client';

export interface Update {
    slide: string;
    index: number;
}
export interface Shortcut {
    index: number;
}

type Handler = (payload?: any) => void;

export interface Bus {
    address: string | null;
    on: (event: string, handler: Handler) => () => void;
    emit: (event: string, payload?: unknown) => void;
}

const PLACEHOLDER = 'this-is-a-dummy-config';
const RELAY_PORT = 3002;

function remoteAddress(): string | null {
    const fromQuery = new URLSearchParams(window.location.search).get('remote');
    if (fromQuery) return fromQuery;
    const injected = window.serverIP;
    if (injected && injected !== PLACEHOLDER) return injected;
    return null;
}

function createBus(): Bus {
    const address = remoteAddress();
    const socket = address ? io(`http://${address}:${RELAY_PORT}`) : null;
    const on = (event: string, handler: Handler) => {
        socket?.on(event, handler);
        return () => {
            socket?.off(event, handler);
        };
    };
    const emit = (event: string, payload?: unknown) => {
        socket?.emit(event, payload);
    };
    return { address, on, emit };
}

export const bus = createBus();

export const SocketContext = React.createContext<{ socket: Bus }>({ socket: bus });

export const SocketProvider: React.FC = ({ children }) => (
    <SocketContext.Provider value={{ socket: bus }}>{children}</SocketContext.Provider>
);
