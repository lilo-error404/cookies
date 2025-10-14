"use client"

import { useItens } from "@/hooks/useItens"
import CardItem from "../ui/CardItem"
import ModalUpdateItem from "../ModalUpdateItem";

export default function Atualizacao({ itemsInitial }) {
    console.log("Listagem: itemsInitial recebidos:", itemsInitial);

    const { items, loading, error, upItem } = useItens(itemsInitial)

    return (
        <>
            <ModalUpdateItem onUpdateItem={(newItem) => { upItem(newItem) }} />
            <ul>
                {items && items.map((item) => {
                    return <CardItem key={item.id} item={item} />
                })}
            </ul>
        </>
    )
}
