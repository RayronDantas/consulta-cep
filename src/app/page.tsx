"use client";

import { useState } from "react";
import Image from "next/image";
import axios from "axios";
import { Spinner } from "@/components/ui/spinner";
import { Button } from "@/components/ui/button";

export default function Home() {
  const [cep, setCep] = useState("");
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSearch() {
    if (!cep) {
      setError("Digite um CEP válido");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await axios.get(`/api/cep?cep=${cep}`); //search params vai passar tudo dps de "?"
      setData(res.data);
    } catch (err) {
      setError("Erro ao buscar o CEP");
    } finally {
      setLoading(false);
    }
  }

  function inputClear() {
    setCep("")
    setData(null)
    setError("")
  }

  // CHAMAR A FUNÇÃO COM ENTER NO INPUT
  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      handleSearch();
    }
  }

  // FUNÇÃO PARA FORMATAR O CPF 000.000.000-00
  function formatCEP(value: string) {
    // Remove tudo que não for número
    let digits = value.replace(/\D/g, "");

    // Limita a 8 números
    if (digits.length > 8) digits = digits.slice(0, 8);

    // Adiciona traço depois dos 5 primeiros
    if (digits.length > 5) {
      digits = digits.replace(/(\d{5})(\d+)/, "$1-$2");
    }

    return digits;
  }

  return (
    <main>
      <section className="bg-blue-500 min-h-screen flex justify-center items-center">
        <div className="flex flex-col p-4">

          <h1 className="text-[26px] uppercase text-white text-center text-shadow-sm font-bold">
            Consulte endereços de todo o Brasil!
          </h1>
          
          <div className="bg-white rounded-2xl flex flex-col-reverse md:flex-row gap-2 md:gap-4 px-4 py-10 max-w-[750px] w-full h-auto shadow-lg justify-between">

            <div className="flex flex-1 flex-col gap-3 p-4">
              <h2 className="text-2xl">Pesquise um CEP válido.</h2>
              <input
              type="text"
              value={cep}
              onChange={(e) => setCep(formatCEP(e.target.value))}
              onKeyDown={handleKeyDown}
              maxLength={9} // 8 números + traço
              placeholder="00000-000"
              className="border rounded-lg w-full px-2 py-0.5"
            />

              <button
              onClick={handleSearch}
              disabled={loading}
              className={`flex items-center justify-center gap-2 rounded-lg px-4 py-2 mt-2 font-semibold transition-all duration-300
                ${loading
                  ? "bg-transparent border border-blue-400 text-blue-400 cursor-not-allowed opacity-70"
                  : "bg-blue-600 hover:bg-blue-700 text-white"
                }`}
              >
              {loading ? (
                <>
                  <Spinner className="w-5 h-5 animate-spin" />
                  Carregando...
                </>
              ) : (
                "Buscar"
              )}
              </button>
              
              {error && <p className="text-red-500">{error}</p>}
              {data && !data.erro && (
                <div className="mt-4 border-t pt-4">
                  <p><strong>CEP:</strong> {data.cep}</p>
                  <p><strong>Logradouro:</strong> {data.logradouro}</p>
                  <p><strong>Bairro:</strong> {data.bairro}</p>
                  <p><strong>Cidade:</strong> {data.localidade} | <strong>DDD:</strong> {data.ddd}</p>
                  <p><strong>Estado:</strong> {data.uf} | <strong>Região:</strong> {data.regiao}</p>
                  <Button variant="destructive" onClick={inputClear} className="cursor-pointer">Limpar</Button>
                </div>
              )}
              {data?.erro && <p className="text-red-500">CEP não encontrado.</p>}
            </div>
            <div className="flex justify-center items-center">
              <Image src="/brazil.png" alt="" width={300} height={300} />
            </div>

          </div>

        </div>
      </section>
    </main>
  );
}
