import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface LeaderboardEntry {
    name: string;
    score: bigint;
    timestamp: bigint;
    penalties: bigint;
}
export interface Question {
    correctIndex: bigint;
    text: string;
    codeSnippet?: string;
    category: string;
    options: Array<string>;
}
export interface backendInterface {
    getLeaderboard(): Promise<Array<LeaderboardEntry>>;
    getQuestions(): Promise<Array<Question>>;
    resetLeaderboard(password: string): Promise<void>;
    submitScore(name: string, score: bigint, penalties: bigint): Promise<void>;
}
