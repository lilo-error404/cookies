"use client"

import { useState, useEffect, useCallback } from "react"
import { api } from "@/lib/api"

export function useItens(itemsInitial = []) {
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(false)
    const [items, setItems] = useState(itemsInitial)



    const addItem = async (newItemData) => {
        setLoading(true)
        setError(null)

        try{
            const createdItem = await api.post("items", newItemData)


            if(createdItem.error) {
                setError("Erro ao criar item")
            }

            setItems(prevItems => [...prevItems, createdItem])
        } catch (error) {

            setError("Erro ao criar item")
        }
    }
 return { items, addItem, loading, error}
}