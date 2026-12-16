export declare function isTrackablePath(path: unknown): boolean;
export declare function record(path: unknown): boolean;
export declare function summary(): { total: number; pages: { path: string; views: number }[] };
export declare function resetForTests(): void;
