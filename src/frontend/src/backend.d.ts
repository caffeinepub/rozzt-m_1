import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface CartEntry {
    itemId: bigint;
    quantity: bigint;
}
export interface Item {
    id: bigint;
    name: string;
    description: string;
    category: string;
    price: bigint;
}
export interface backendInterface {
    addProduct(name: string, price: bigint, category: string, description: string): Promise<void>;
    addToCart(itemId: bigint, quantity: bigint): Promise<void>;
    getAllProducts(): Promise<Array<Item>>;
    getCartContents(): Promise<Array<CartEntry>>;
    getCartTotal(): Promise<bigint>;
    getProduct(id: bigint): Promise<Item>;
    removeFromCart(itemId: bigint): Promise<void>;
    signupForNewsletter(email: string): Promise<void>;
}
