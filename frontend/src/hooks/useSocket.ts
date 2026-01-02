import { useEffect, useState } from "react";

export const useSocket = () => {
    const [socket, setSocket] = useState<WebSocket | null>(null);
    const WS_URL = 'ws://localhost:8080';

    useEffect(() => {
        const ws = new WebSocket(WS_URL);
        ws.onopen = () => {
            console.log('WebSocket connection established');
            setSocket(ws);
        }

        ws.onclose = () => {
            console.log('WebSocket connection closed');
            setSocket(null);
        }

        ws.onerror = (error) => {
            console.error('WebSocket error: ', error);
        }
    }, []);

    return socket;
}