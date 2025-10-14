export default function CardItem ({item}) {
    return (
        <>
        <li className="p-2 border-2 border-border rounded-xl">
            <h2>{item.titulo}</h2>
            <p>{item.status}</p>
            <button className="w-32 h-10 bg-gray-600 text-sm text-white font-bold rounded-lg">Atualizar item</button>
            <button className="w-32 h-10  border border-black hover:border-transparent bg-transparent hover:bg-red-600 text-sm font-bold hover:text-white rounded-lg">Excluir item</button>
        </li>
        </>
    )
}