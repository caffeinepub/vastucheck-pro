import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Lead {
    name: string;
    email: string;
    phone: string;
}
export interface FieldResult {
    field: string;
    value: string;
    evaluation: string;
    points: bigint;
}
export interface VastuInput {
    balcony: string;
    masterBedroom: string;
    staircase: string;
    kitchen: string;
    livingRoom: string;
    poojaRoom: string;
    toilet: string;
    openArea: string;
    mainEntrance: string;
}
export interface EvaluationResult {
    status: string;
    results: Array<FieldResult>;
    totalScore: bigint;
}
export interface backendInterface {
    evaluateVastu(input: VastuInput): Promise<EvaluationResult>;
    getLead(): Promise<Lead>;
    getLeads(): Promise<Array<[Principal, Lead]>>;
    hasLead(): Promise<boolean>;
    submitLead(name: string, phone: string, email: string): Promise<void>;
}
