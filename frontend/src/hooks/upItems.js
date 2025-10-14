"use client";

import { useState, useEffect, useCallback } from "react";
import { api } from "@/lib/api";

export function useItens(itemsInitial = []) {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [items, setItems] = useState(itemsInitial);

    const upItem = async (updateItemData) => {
        setLoading(true);
        setError(null);

        try {
            const response = await api.post("items", updateItemData);

            if (response.error) {
                throw new Error("Erro ao atualizar item");
            }

            const updatedItem = response.data;

            setItems((prevItems) => {
                const exists = prevItems.find((item) => item.id === updatedItem.id);
                if (exists) {
                    return prevItems.map((item) =>
                        item.id === updatedItem.id ? updatedItem : item
                    );
                } else {
                    return [...prevItems, updatedItem];
                }
            });
        } catch (error) {
            setError("Erro ao atualizar item");
            console.error("Erro ao atualizar item", error);
        } finally {
            setLoading(false);
        }
    };

    return { items, upItem, loading, error };
}