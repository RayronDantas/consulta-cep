import axios from "axios";
import { NextResponse } from "next/server";

export async function GET(req: Request) { 
//req é um objeto que tem algo assim: {
//   method: "GET",
//   url: "http://localhost:3000/api/cep?cep=60345-110", o searchParams vai pegar justo o que tiver dps de "?"
//   headers: { ... },
//   body: null,
//   ...
// }

  const { searchParams } = new URL(req.url); 
// o construtor URL vai fazer algo do tipo:
// URL {
//   href: "http://localhost:3000/api/cep?cep=60345-110",
//   origin: "http://localhost:3000",
//   protocol: "http:",
//   host: "localhost:3000",
//   pathname: "/api/cep",
//   search: "?cep=60345-110",
//   searchParams: URLSearchParams { 'cep' => '60345-110' }
// }

  const cep = searchParams.get("cep"); //pega o valor dentro de 'cep' no searchParams

  if (!cep) {
    return NextResponse.json({ error: "CEP não informado" }, { status: 400 });
  }

  try {
    const { data } = await axios.get(`https://viacep.com.br/ws/${cep}/json/`);
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: "Erro ao buscar o CEP" }, { status: 500 });
  }
}
