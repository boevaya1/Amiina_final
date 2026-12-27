export interface Product {
    id: number;
    name: string;
    brand: string;
    category: string;
    description: string;
    price: number;
}

export interface User {
    id: number;
    email: string;
    name: string;
}

export interface LoginData {
    email: string;
    password: string;
}

export interface LoginResponse {
    access_token: string;
    token_type: string;
}