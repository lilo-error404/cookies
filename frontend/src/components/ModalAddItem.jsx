"use client"

import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useState } from "react"

export default function ModalAddItem({ onAddItem }) {
    const [titulo, setTitulo] = useState("");
    const [status, setStatus] = useState("");

    return (
        <Dialog>
            <form>
                <DialogTrigger asChild>
                    <Button variant="outline">Adicionar item</Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                        <DialogTitle>Adicionando item</DialogTitle>
                        <DialogDescription>
                            Utilize esse modal para adcionar um novo item a sua lista.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4">
                        <div className="grid gap-3">
                            <Label htmlFor="name-1">Título</Label>
                            <Input id="name-1" name="name" defaultValue="Pedro Duarte" value={titulo} onChange={(e) => { setTitulo(e.target.value) }} />
                        </div>
                        <div className="grid gap-3">
                            <Label htmlFor="username-1">Status</Label>
                            <Input id="username-1" name="username" defaultValue="@peduarte" value={status} onChange={(e) => { setStatus(e.target.value) }} />
                        </div>
                    </div>
                    <DialogFooter>
                        <DialogClose asChild>
                            <Button variant="outline">Cancelar</Button>
                        </DialogClose>
                        <Button type="submit" onClick={(e) => {
                            e.preventDefault()
                            onAddItem({ titulo, status })
                        }}>Save changes</Button>
                    </DialogFooter>
                </DialogContent>
            </form>
        </Dialog>
    )
}
