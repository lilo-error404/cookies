"use client"

import { useState, useEffect, useCallback } from "react"
import { api } from "@/lib/api"

export function useItens(itemsInitial = []) {
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(false)
    const [items, setItems] = useState(itemsInitial)

    console.log("useItens: items no estado inicial do hook:", items); // Log 8


    const addItem = async (newItemData) => {
        console.log("addItem: Novo item a ser adicionado:", newItemData) // Log 9

        console.log(newItemData)
        
        setLoading(true)
        setError(null)

        try{
            const createdItem = await api.post("items", newItemData)
            console.log("addItem: Item criado pela API:", createdItem) // Log 10


            if(createdItem.error) {
                setError("Erro ao criar item")
            }

            setItems(prevItems => [...prevItems, createdItem])
        } catch (error) {
            console.error("addItem: Erro ao adicionar item:", error); // Log 11

            setError("Erro ao criar item")
        }
    }
 return { items, addItem, loading, error}
}