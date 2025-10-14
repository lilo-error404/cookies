"use client"

import { useItens } from "@/hooks/useItens"
import CardItem from "../ui/CardItem"
import ModalAddItem from "../ModalAddItem"

export default function Listagem({ itemsInitial }) {
   console.log("Listagem: itemsInitial recebidos:", itemsInitial);
   
   const { items, loading, error, addItem } = useItens(itemsInitial)

   return (
   <>
      <ModalAddItem onAddItem={(newItem) => { addItem(newItem) }} />
      <ul>
      {items && items.map((item) => {
         return <CardItem key={item.id} item={item} />
      })}
      </ul>
   </>
   )
}
