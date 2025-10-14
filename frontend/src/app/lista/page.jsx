import Listagem from "@/components/blocks/Listagem";
import Atualizacao from "@/components/blocks/Atualizacao";
import { apiServer } from "@/lib/api-server";

export default async function Lista() {

    let items = [];

    try {
        const response = await apiServer.get('items');
        console.log("page.jsx (SERVER): Resposta bruta da API:", response);
        items = response;
    } catch (error) {

        items = [];
    }

    return (
        <>
            <Listagem itemsInitial={items} />
        </>
    );
}
