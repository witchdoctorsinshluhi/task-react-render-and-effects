import { useEffect, useState } from 'react';
import { subscribe, unsubscribe } from './resources/API';

export function Effects({ sourceId }: { sourceId: string }) {
    const [message, setMessage] = useState(-1);

    useEffect(() => {
        setMessage(-1);
        const receive = (value: number) => setMessage(value);
        subscribe(sourceId, receive);
        return () => {
            unsubscribe(sourceId, receive);
        };
    }, [sourceId]);

    return <div>{sourceId}: {message}</div>;
}
