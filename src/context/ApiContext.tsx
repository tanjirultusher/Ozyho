"use client";

import React, { createContext, useContext, ReactNode } from "react";

// Base API URL — swap this for your actual backend
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "https://api.ozyho.com";

interface ApiContextValue {
  get: <T>(endpoint: string) => Promise<T>;
  post: <T>(endpoint: string, body: unknown) => Promise<T>;
}

const ApiContext = createContext<ApiContextValue | undefined>(undefined);

async function apiFetch<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE_URL}${endpoint}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });

  if (!res.ok) {
    throw new Error(`API error ${res.status}: ${res.statusText}`);
  }

  return res.json() as Promise<T>;
}

export function ApiProvider({ children }: { children: ReactNode }) {
  const get = <T,>(endpoint: string) => apiFetch<T>(endpoint);

  const post = <T,>(endpoint: string, body: unknown) =>
    apiFetch<T>(endpoint, {
      method: "POST",
      body: JSON.stringify(body),
    });

  return (
    <ApiContext.Provider value={{ get, post }}>
      {children}
    </ApiContext.Provider>
  );
}

export function useApi() {
  const ctx = useContext(ApiContext);
  if (!ctx) throw new Error("useApi must be used within ApiProvider");
  return ctx;
}
