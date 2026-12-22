
import { useEffect, useState } from "react";
import provinciasData from "../../components/Json/provincias.json";
import municipiosData from "../../components/Json/municipios.json"
type TipoViagem = "ida" | "ida-volta";

const horariosDisponiveis = [
    "06:00",
    "07:00",
    "08:00",
    "09:00",
    "10:00",
    "12:00",
    "14:00",
    "16:00",
    "18:00",
    "20:00",
];
interface Provincia {
    id: number;
    nome: string;
    capital: string;
    country_id: number;
}

interface Municipio {
    id: number;
    nome: string;
    provincia_id: number;
}



export default function BookingSearch() {
    const [tipoViagem, setTipoViagem] = useState<TipoViagem>("ida");

    const [origem, setOrigem] = useState("");
    const [destino, setDestino] = useState("");

    const [dataIda, setDataIda] = useState("");
    const [dataVolta, setDataVolta] = useState("");

    const [horarioIda, setHorarioIda] = useState("");
    const [horarioVolta, setHorarioVolta] = useState("");

    const hoje = new Date().toLocaleDateString("en-CA");


    const provincias: Provincia[] = provinciasData.provincia;
    const municipios: Municipio[] = municipiosData.municipios;

    console.log("provincias e munici[io ", provincias, municipios)


    const buscarViagem = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (origem === destino) {
            alert("O local de partida e o destino devem ser diferentes.");
            return;
        }

        if (tipoViagem === "ida-volta" && dataVolta < dataIda) {
            alert("A data de volta não pode ser anterior à data de ida.");
            return;
        }

        const pesquisa = {
            tipoViagem,
            origem,
            destino,
            dataIda,
            dataVolta: tipoViagem === "ida-volta" ? dataVolta : null,
            horarioIda,
            horarioVolta: tipoViagem === "ida-volta" ? horarioVolta : null,
        };

        console.log("Dados da pesquisa:", pesquisa);

        alert("Pesquisa realizada! Consulte os horários disponíveis.");
    };

    return (
        <section className="relative z-20 -mt-8 px-4 mb-10">
            <div className="max-w-7xl mx-auto bg-white rounded-xl shadow-xl border border-gray-100 p-5 md:p-7">

                <form onSubmit={buscarViagem}>

                    {/* Tipo de viagem */}
                    <div className="flex items-center gap-6 mb-5">

                        <label className="flex items-center gap-2 cursor-pointer text-gray-600">
                            <input
                                type="radio"
                                name="tipoViagem"
                                checked={tipoViagem === "ida"}
                                onChange={() => {
                                    setTipoViagem("ida");
                                    setDataVolta("");
                                    setHorarioVolta("");
                                }}
                                className="w-4 h-4 accent-amber-500"
                            />
                            Ida
                        </label>

                        <label className="flex items-center gap-2 cursor-pointer text-gray-600">
                            <input
                                type="radio"
                                name="tipoViagem"
                                checked={tipoViagem === "ida-volta"}
                                onChange={() => setTipoViagem("ida-volta")}
                                className="w-4 h-4 accent-amber-500"
                            />
                            Ida e Volta
                        </label>

                    </div>

                    {/* Campos da pesquisa */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4">

                        {/* Origem */}

                        <div className="lg:col-span-3">
                            <label className="block text-sm font-medium text-gray-600 mb-2">
                                Local de partida
                            </label>

                            <select
                                required
                                value={origem}
                                onChange={(e) => setOrigem(e.target.value)}
                                className="w-full h-14 border border-gray-200 rounded-lg px-4 bg-white outline-none focus:ring-2 focus:ring-amber-400"
                            >
                                <option value="">Selecione a partida</option>

                                {provincias.map((provincia) => (
                                    <option key={provincia.id} value={provincia.id}>
                                        {provincia.nome}
                                    </option>
                                ))}
                            </select>
                        </div>


                        {/* Destino */}

                        <div className="lg:col-span-3">
                            <label className="block text-sm font-medium text-gray-600 mb-2">
                                Destino
                            </label>

                            <select
                                required
                                value={destino}
                                onChange={(e) => setDestino(e.target.value)}
                                className="w-full h-14 border border-gray-200 rounded-lg px-4 bg-white outline-none focus:ring-2 focus:ring-amber-400"
                            >
                                <option value="">Selecione o destino</option>

                                {provincias.map((provincia) => (
                                    <option key={provincia.id} value={provincia.id}>
                                        {provincia.nome}
                                    </option>
                                ))}
                                   
                                
                            </select>
                        </div>

                        {/* Data de ida */}
                        <div className="lg:col-span-2">
                            <label className="block text-sm font-medium text-gray-600 mb-2">
                                Data de ida
                            </label>

                            <input
                                type="date"
                                required
                                min={hoje}
                                value={dataIda}
                                onChange={(e) => {
                                    setDataIda(e.target.value);
                                    if (dataVolta && e.target.value > dataVolta) {
                                        setDataVolta("");
                                    }
                                }}
                                className="w-full h-14 border border-gray-200 rounded-lg px-3 outline-none focus:ring-2 focus:ring-amber-400"
                            />
                        </div>

                        {/* Data de volta */}
                        {tipoViagem === "ida-volta" && (
                            <div className="lg:col-span-2">
                                <label className="block text-sm font-medium text-gray-600 mb-2">
                                    Data de volta
                                </label>

                                <input
                                    type="date"
                                    required
                                    min={dataIda || hoje}
                                    value={dataVolta}
                                    onChange={(e) => setDataVolta(e.target.value)}
                                    className="w-full h-14 border border-gray-200 rounded-lg px-3 outline-none focus:ring-2 focus:ring-amber-400"
                                />
                            </div>
                        )}

                        {/* Horário de ida */}
                        <div className={tipoViagem === "ida" ? "lg:col-span-2" : "lg:col-span-2"}>
                            <label className="block text-sm font-medium text-gray-600 mb-2">
                                Horário de ida
                            </label>

                            <select
                                required
                                value={horarioIda}
                                onChange={(e) => setHorarioIda(e.target.value)}
                                className="w-full h-14 border border-gray-200 rounded-lg px-3 bg-white outline-none focus:ring-2 focus:ring-amber-400"
                            >
                                <option value="">Escolha o horário</option>

                                {horariosDisponiveis.map((hora) => (
                                    <option key={hora} value={hora}>
                                        {hora}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Horário de volta */}
                        {tipoViagem === "ida-volta" && (
                            <div className="lg:col-span-2">
                                <label className="block text-sm font-medium text-gray-600 mb-2">
                                    Horário de volta
                                </label>

                                <select
                                    required
                                    value={horarioVolta}
                                    onChange={(e) => setHorarioVolta(e.target.value)}
                                    className="w-full h-14 border border-gray-200 rounded-lg px-3 bg-white outline-none focus:ring-2 focus:ring-amber-400"
                                >
                                    <option value="">Escolha o horário</option>

                                    {horariosDisponiveis.map((hora) => (
                                        <option key={hora} value={hora}>
                                            {hora}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        )}

                        {/* Botão */}
                        <div className="lg:col-span-2 flex items-end">
                            <button
                                type="submit"
                                className="w-full h-14 bg-amber-500 hover:bg-amber-600 text-white font-semibold rounded-lg transition shadow-md"
                            >
                                Buscar viagens
                            </button>
                        </div>

                    </div>
                </form>
            </div>
        </section>
    );
}
