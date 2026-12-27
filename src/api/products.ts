import { api } from "./client";
import type { Product, LoginData, LoginResponse, User } from "./types";

export async function getProducts(): Promise<Product[]> {
    const { data } = await api.get<Product[]>("/products");
    return data;
}

export async function getProduct(id: number): Promise<Product> {
    const { data } = await api.get<Product>(`/products/${id}`);
    return data;
}

export async function getCategories(): Promise<string[]> {
    const products = await getProducts();
    return [...new Set(products.map((product) => product.category))];
}

export async function login(data: LoginData): Promise<LoginResponse> {
    const response = await api.post<LoginResponse>("/auth/login", data);
    return response.data;
}

export async function getMe(): Promise<User> {
    const response = await api.get<User>("/auth/me");
    return response.data;
}