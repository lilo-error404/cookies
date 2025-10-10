export default function CardItem ({item}) {
    console.log("CardItem: Recebendo item:", item); // Log 6
    if (!item) {
        return null; // Não renderiza se o item for undefined/null
    }

    return (
        <>
        <li className="p-2 border-2 border-border rounded-xl">
            <h2>{item.titulo}</h2>
            <p>{item.status}</p>
        </li>
        </>
    )
}