import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface QuoteRequest {
    customerName: string;
    serviceType: ServiceType;
    propertyType: PropertyType;
    bedrooms: bigint;
    propertyAddress: string;
    email: string;
    message: string;
    preferredDate: string;
    phone: string;
    bathrooms: bigint;
}
export enum PropertyType {
    house = "house",
    unit = "unit",
    apartment = "apartment"
}
export enum ServiceType {
    bondCleaning = "bondCleaning",
    windowCleaning = "windowCleaning",
    fullBondClean = "fullBondClean",
    ovenCleaning = "ovenCleaning",
    bathroomCleaning = "bathroomCleaning",
    carpetCleaning = "carpetCleaning"
}
export interface backendInterface {
    getAllQuoteRequests(): Promise<Array<QuoteRequest>>;
    submitQuoteRequest(quote: QuoteRequest): Promise<void>;
}
