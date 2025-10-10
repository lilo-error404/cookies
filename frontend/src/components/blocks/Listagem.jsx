"use client"

import { useItens } from "@/hooks/useItens"
import CardItem from "../ui/CardItem"
import ModalAddItem from "../ModalAddItem"

export default function Listagem({ itemsInitial }) {
   console.log("Listagem: itemsInitial recebidos:", itemsInitial);
   
   const { items, loading, error, addItem } = useItens(itemsInitial)

   console.log("Listagem: items do hook useItens:", items);     // Log 2
   console.log("Listagem: loading:", loading, "error:", error); // Log 3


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
