import { taskMarker } from './reading-source';

export { taskMarker };

export function replaceTaskSymbol(line: string, symbol: string): string {
    const marker = taskMarker(line);
    return marker ? line.slice(0, marker.offset) + symbol + line.slice(marker.offset + 1) : line;
}
