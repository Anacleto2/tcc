
import { useEffect, useState, type FormEvent } from "react";


interface Location {
  id: string;
  name: string;
  province: string;
  municipality?: string | null;
  status: "ACTIVE" | "INACTIVE";
}

interface RouteStop {
  id: string;
  routeId: string;
  locationId: string;
  stopOrder: number;
  isBoardingAllowed: boolean;
  isDropoffAllowed: boolean;
  location: Location;
}

interface Route {
  id: string;
  name: string;
  distanceKm: string | number;
  estimatedDurationMinutes: number;
  status: string;
  createdAt: string;
  updatedAt: string;
  stops: RouteStop[];
}

interface StopForm {
  locationId: string;
  isBoardingAllowed: boolean;
  isDropoffAllowed: boolean;
}

interface RouteForm {
  name: string;
  distanceKm: string;
  estimatedDurationMinutes: string;
  stops: StopForm[];
}

const initialForm: RouteForm = {
  name: "",
  distanceKm: "",
  estimatedDurationMinutes: "",
  stops: [
    {
      locationId: "",
      isBoardingAllowed: true,
      isDropoffAllowed: false,
    },
    {
      locationId: "",
      isBoardingAllowed: false,
      isDropoffAllowed: true,
    },
  ],
};

export default function Listas() {
  const [rotas, setRotas] = useState<Route[]>([]);
  const [locations, setLocations] = useState<Location[]>([]);

  const [form, setForm] = useState<RouteForm>(initialForm);

  const [modalAberto, setModalAberto] = useState(false);
  const [rotaSelecionada, setRotaSelecionada] = useState<Route | null>(null);

  const [pesquisa, setPesquisa] = useState("");
  const [filtroEstado, setFiltroEstado] = useState("TODOS");

  const [carregando, setCarregando] = useState(false);
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");

  // ==========================================
  // CARREGAR ROTAS
  // ==========================================

  async function carregarRotas() {
    try {
      setCarregando(true);

      const response = await api.get("/routes");

      setRotas(response.data.data || []);
    } catch (error) {
      console.error("Erro ao carregar rotas:", error);
      setErro("Não foi possível carregar as rotas.");
    } finally {
      setCarregando(false);
    }
  }

  // ==========================================
  // CARREGAR LOCALIDADES
  // ==========================================

  async function carregarLocations() {
    try {
      const response = await api.get("/locations");

      setLocations(response.data.data || []);
    } catch (error) {
      console.error("Erro ao carregar localidades:", error);
      setErro("Não foi possível carregar as localidades.");
    }
  }

  useEffect(() => {
    carregarRotas();
    carregarLocations();
  }, []);

  // ==========================================
  // ABRIR MODAL
  // ==========================================

  function abrirModal() {
    setForm({
      ...initialForm,
      stops: initialForm.stops.map((stop) => ({ ...stop })),
    });

    setErro("");
    setSucesso("");
    setModalAberto(true);
  }

  function fecharModal() {
    setModalAberto(false);
    setForm({
      ...initialForm,
      stops: initialForm.stops.map((stop) => ({ ...stop })),
    });
  }

  // ==========================================
  // ACTUALIZAR PARAGEM
  // ==========================================

  function actualizarStop(
    index: number,
    campo: keyof StopForm,
    valor: string | boolean
  ) {
    const novasParagens = [...form.stops];

    novasParagens[index] = {
      ...novasParagens[index],
      [campo]: valor,
    };

    setForm({
      ...form,
      stops: novasParagens,
    });
  }

  // ==========================================
  // ADICIONAR PARAGEM
  // ==========================================

  function adicionarStop() {
    setForm({
      ...form,
      stops: [
        ...form.stops,
        {
          locationId: "",
          isBoardingAllowed: true,
          isDropoffAllowed: true,
        },
      ],
    });
  }

  // ==========================================
  // REMOVER PARAGEM
  // ==========================================

  function removerStop(index: number) {
    if (form.stops.length <= 2) {
      setErro("Uma rota deve ter pelo menos duas localidades.");
      return;
    }

    setForm({
      ...form,
      stops: form.stops.filter((_, i) => i !== index),
    });

    setErro("");
  }

  // ==========================================
  // ALTERAR ORDEM DAS PARAGENS
  // ==========================================

  function moverStop(index: number, direcao: number) {
    const novoIndex = index + direcao;

    if (novoIndex < 0 || novoIndex >= form.stops.length) return;

    const novasParagens = [...form.stops];

    [novasParagens[index], novasParagens[novoIndex]] = [
      novasParagens[novoIndex],
      novasParagens[index],
    ];

    setForm({
      ...form,
      stops: novasParagens,
    });
  }

  // ==========================================
  // CRIAR ROTA
  // ==========================================

  async function criarRota(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setErro("");
    setSucesso("");

    if (form.stops.length < 2) {
      setErro("A rota deve possuir pelo menos duas localidades.");
      return;
    }

    const ids = form.stops.map((stop) => stop.locationId);

    if (ids.some((id) => !id)) {
      setErro("Selecciona uma localidade para todas as paragens.");
      return;
    }

    if (new Set(ids).size !== ids.length) {
      setErro("Não podes adicionar a mesma localidade mais de uma vez.");
      return;
    }

    if (form.stops.some(
      (stop) => !stop.isBoardingAllowed && !stop.isDropoffAllowed
    )) {
      setErro("Cada paragem deve permitir embarque ou desembarque.");
      return;
    }

    const payload = {
      name: form.name.trim(),
      distanceKm: Number(form.distanceKm),
      estimatedDurationMinutes: Number(form.estimatedDurationMinutes),
      stops: form.stops.map((stop) => ({
        locationId: stop.locationId,
        isBoardingAllowed: stop.isBoardingAllowed,
        isDropoffAllowed: stop.isDropoffAllowed,
      })),
    };

    try {
      setSalvando(true);

      await api.post("/routes", payload);

      setSucesso("Rota criada com sucesso!");

      fecharModal();

      await carregarRotas();
    } catch (error) {
      console.error("Erro ao criar rota:", error);
      setErro("Não foi possível criar a rota. Verifica os dados e tenta novamente.");
    } finally {
      setSalvando(false);
    }
  }

  // ==========================================
  // PESQUISA E FILTROS
  // ==========================================

  const rotasFiltradas = rotas.filter((rota) => {
    const correspondePesquisa = rota.name
      .toLowerCase()
      .includes(pesquisa.toLowerCase());

    const correspondeEstado =
      filtroEstado === "TODOS" || rota.status === filtroEstado;

    return correspondePesquisa && correspondeEstado;
  });

  // ==========================================
  // FORMATAR DURAÇÃO
  // ==========================================

  function formatarDuracao(minutos: number) {
    const horas = Math.floor(minutos / 60);
    const minutosRestantes = minutos % 60;

    if (horas === 0) return `${minutosRestantes} min`;

    return minutosRestantes
      ? `${horas}h ${minutosRestantes}min`
      : `${horas}h`;
  }

  function formatarEstado(status: string) {
    const estados: Record<string, string> = {
      ACTIVE: "Activa",
      INACTIVE: "Inactiva",
      DRAFT: "rotas inactivas",
    };

    return estados[status] || status;
  }

  function corEstado(status: string) {
    if (status === "ACTIVE") {
      return "bg-green-100 text-green-700";
    }

    if (status === "INACTIVE") {
      return "bg-red-100 text-red-700";
    }

    return "bg-amber-100 text-amber-700";
  }

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">

      {/* CABEÇALHO */}

      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="text-2xl font-bold text-[#103D67]">
            Gestão de Rotas
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Consulta e organiza os trajectos de viagem da Cidrália.
          </p>
        </div>

        <button
          onClick={abrirModal}
          className="rounded-lg bg-[#103D67] px-5 py-3 font-semibold text-white transition hover:bg-[#1673B9]"
        >
          + Criar nova rota
        </button>
      </div>

      {/* MENSAGENS */}

      {sucesso && (
        <div className="mb-5 rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-700">
          {sucesso}
        </div>
      )}

      {erro && !modalAberto && (
        <div className="mb-5 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {erro}
        </div>
      )}

      {/* INDICADORES */}

      <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-3">

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Total de rotas</p>
          <h2 className="mt-2 text-3xl font-bold text-[#103D67]">
            {rotas.length}
          </h2>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Rotas activas</p>
          <h2 className="mt-2 text-3xl font-bold text-green-600">
            {rotas.filter((r) => r.status === "ACTIVE").length}
          </h2>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">rotas inactivas</p>
          <h2 className="mt-2 text-3xl font-bold text-amber-600">
            {rotas.filter((r) => r.status === "DRAFT").length}
          </h2>
        </div>

      </div>

      {/* PESQUISA E FILTRO */}

      <div className="mb-5 flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm md:flex-row">

        <input
          type="text"
          placeholder="Pesquisar rota..."
          value={pesquisa}
          onChange={(e) => setPesquisa(e.target.value)}
          className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-[#1673B9] focus:ring-2 focus:ring-blue-100"
        />

        <select
          value={filtroEstado}
          onChange={(e) => setFiltroEstado(e.target.value)}
          className="rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-[#1673B9]"
        >
          <option value="TODOS">Todos os estados</option>
          <option value="ACTIVE">Activas</option>
          <option value="DRAFT">rotas inactivas</option>
          <option value="INACTIVE">Inactivas</option>
        </select>

      </div>

      {/* LISTAGEM */}

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

        <div className="border-b border-slate-200 px-5 py-4">
          <h2 className="font-bold text-[#103D67]">
            Rotas registadas
          </h2>
        </div>

        <div className="overflow-x-auto">

          <table className="w-full text-left text-sm">

            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-5 py-4">Rota</th>
                <th className="px-5 py-4">Paragens</th>
                <th className="px-5 py-4">Distância</th>
                <th className="px-5 py-4">Duração</th>
                <th className="px-5 py-4">Estado</th>
                <th className="px-5 py-4 text-center">Detalhes</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">

              {carregando ? (
                <tr>
                  <td colSpan={6} className="px-5 py-10 text-center text-slate-500">
                    A carregar rotas...
                  </td>
                </tr>
              ) : rotasFiltradas.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-5 py-10 text-center text-slate-500">
                    Nenhuma rota encontrada.
                  </td>
                </tr>
              ) : (
                rotasFiltradas.map((rota) => (
                  <tr key={rota.id} className="transition hover:bg-slate-50">

                    <td className="px-5 py-4">
                      <p className="font-semibold text-[#103D67]">
                        {rota.name}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        ID: {rota.id.slice(0, 8)}
                      </p>
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      <div className="flex flex-col gap-1">
                        {rota.stops
                          ?.slice()
                          .sort((a, b) => a.stopOrder - b.stopOrder)
                          .map((stop) => (
                            <span key={stop.id}>
                              {stop.stopOrder}. {stop.location?.name || "Localidade"}
                            </span>
                          ))}
                      </div>
                    </td>

                    <td className="px-5 py-4 font-medium text-slate-700">
                      {rota.distanceKm} km
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {formatarDuracao(rota.estimatedDurationMinutes)}
                    </td>

                    <td className="px-5 py-4">
                      <span className={`rounded-full px-3 py-1 text-xs font-semibold ${corEstado(rota.status)}`}>
                        {formatarEstado(rota.status)}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-center">
                      <button
                        onClick={() => setRotaSelecionada(rota)}
                        className="rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700 hover:bg-blue-100"
                      >
                        Ver detalhes
                      </button>
                    </td>

                  </tr>
                ))
              )}

            </tbody>

          </table>

        </div>
      </div>

      {/* MODAL DE CRIAÇÃO */}

      {modalAberto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">

          <div className="my-6 w-full max-w-3xl rounded-2xl bg-white shadow-xl">

            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-5">

              <div>
                <h2 className="text-xl font-bold text-[#103D67]">
                  Criar nova rota
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Preenche os dados do trajecto e as respectivas paragens.
                </p>
              </div>

              <button
                onClick={fecharModal}
                className="text-2xl text-slate-400 hover:text-red-500"
              >
                ×
              </button>

            </div>

            <form onSubmit={criarRota} className="space-y-6 p-6">

              {/* DADOS DA ROTA */}

              <div>
                <h3 className="mb-4 font-semibold text-[#103D67]">
                  1. Dados gerais
                </h3>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

                  <div className="md:col-span-2">
                    <label className="mb-1 block text-sm font-medium text-slate-700">
                      Nome da rota
                    </label>

                    <input
                      required
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      placeholder="Ex.: Benguela - Luanda"
                      className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-[#1673B9]"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-sm font-medium text-slate-700">
                      Distância (km)
                    </label>

                    <input
                      required
                      type="number"
                      min="1"
                      step="any"
                      value={form.distanceKm}
                      onChange={(e) =>
                        setForm({ ...form, distanceKm: e.target.value })
                      }
                      placeholder="Ex.: 550"
                      className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-[#1673B9]"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-sm font-medium text-slate-700">
                      Duração estimada (minutos)
                    </label>

                    <input
                      required
                      type="number"
                      min="1"
                      value={form.estimatedDurationMinutes}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          estimatedDurationMinutes: e.target.value,
                        })
                      }
                      placeholder="Ex.: 480"
                      className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-[#1673B9]"
                    />
                  </div>

                </div>
              </div>

              {/* PARAGENS */}

              <div>

                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-[#103D67]">
                      2. Paragens da rota
                    </h3>

                    <p className="mt-1 text-xs text-slate-500">
                      Define as localidades e a ordem do trajecto.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={adicionarStop}
                    className="rounded-lg bg-blue-50 px-3 py-2 text-sm font-semibold text-blue-700 hover:bg-blue-100"
                  >
                    + Adicionar paragem
                  </button>

                </div>

                <div className="space-y-4">

                  {form.stops.map((stop, index) => (

                    <div
                      key={index}
                      className="rounded-xl border border-slate-200 bg-slate-50 p-4"
                    >

                      <div className="mb-4 flex items-center justify-between">

                        <span className="font-semibold text-[#103D67]">
                          Paragem {index + 1}
                        </span>

                        <div className="flex gap-2">

                          <button
                            type="button"
                            disabled={index === 0}
                            onClick={() => moverStop(index, -1)}
                            className="rounded-md border border-slate-300 px-2 py-1 text-sm disabled:opacity-30"
                            title="Mover para cima"
                          >
                            ↑
                          </button>

                          <button
                            type="button"
                            disabled={index === form.stops.length - 1}
                            onClick={() => moverStop(index, 1)}
                            className="rounded-md border border-slate-300 px-2 py-1 text-sm disabled:opacity-30"
                            title="Mover para baixo"
                          >
                            ↓
                          </button>

                          <button
                            type="button"
                            onClick={() => removerStop(index)}
                            className="rounded-md bg-red-50 px-2 py-1 text-sm text-red-600 hover:bg-red-100"
                          >
                            Remover
                          </button>

                        </div>
                      </div>

                      <label className="mb-1 block text-sm font-medium text-slate-700">
                        Localidade
                      </label>

                      <select
                        required
                        value={stop.locationId}
                        onChange={(e) =>
                          actualizarStop(index, "locationId", e.target.value)
                        }
                        className="mb-4 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-[#1673B9]"
                      >

                        <option value="">
                          Selecciona uma localidade
                        </option>

                        {locations
                          .filter((location) => location.status === "ACTIVE")
                          .map((location) => (
                            <option key={location.id} value={location.id}>
                              {location.name} - {location.province}
                              {location.municipality
                                ? ` (${location.municipality})`
                                : ""}
                            </option>
                          ))}

                      </select>

                      <div className="flex flex-col gap-3 sm:flex-row">

                        <label className="flex items-center gap-2 text-sm text-slate-600">
                          <input
                            type="checkbox"
                            checked={stop.isBoardingAllowed}
                            onChange={(e) =>
                              actualizarStop(
                                index,
                                "isBoardingAllowed",
                                e.target.checked
                              )
                            }
                            className="h-4 w-4 accent-[#1673B9]"
                          />
                          Permitir embarque
                        </label>

                        <label className="flex items-center gap-2 text-sm text-slate-600">
                          <input
                            type="checkbox"
                            checked={stop.isDropoffAllowed}
                            onChange={(e) =>
                              actualizarStop(
                                index,
                                "isDropoffAllowed",
                                e.target.checked
                              )
                            }
                            className="h-4 w-4 accent-[#1673B9]"
                          />
                          Permitir desembarque
                        </label>

                      </div>

                    </div>

                  ))}

                </div>

              </div>

              {/* ERRO */}

              {erro && (
                <div className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                  {erro}
                </div>
              )}

              {/* BOTÕES */}

              <div className="flex flex-col-reverse justify-end gap-3 border-t border-slate-200 pt-5 sm:flex-row">

                <button
                  type="button"
                  onClick={fecharModal}
                  disabled={salvando}
                  className="rounded-lg border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Cancelar
                </button>

                <button
                  type="submit"
                  disabled={salvando}
                  className="rounded-lg bg-[#103D67] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1673B9] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {salvando ? "A guardar..." : "Criar rota"}
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

      {/* MODAL DE DETALHES */}

      {rotaSelecionada && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">

          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">

            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-bold text-[#103D67]">
                Detalhes da rota
              </h2>

              <button
                onClick={() => setRotaSelecionada(null)}
                className="text-2xl text-slate-400 hover:text-red-500"
              >
                ×
              </button>
            </div>

            <h3 className="text-lg font-semibold text-slate-800">
              {rotaSelecionada.name}
            </h3>

            <div className="mt-4 grid grid-cols-2 gap-3">

              <div className="rounded-lg bg-slate-50 p-3">
                <p className="text-xs text-slate-500">Distância</p>
                <p className="mt-1 font-bold text-[#103D67]">
                  {rotaSelecionada.distanceKm} km
                </p>
              </div>

              <div className="rounded-lg bg-slate-50 p-3">
                <p className="text-xs text-slate-500">Duração estimada</p>
                <p className="mt-1 font-bold text-[#103D67]">
                  {formatarDuracao(rotaSelecionada.estimatedDurationMinutes)}
                </p>
              </div>

            </div>

            <div className="mt-5">
              <h4 className="mb-3 font-semibold text-[#103D67]">
                Trajecto e paragens
              </h4>

              <div className="space-y-3">

                {rotaSelecionada.stops
                  ?.slice()
                  .sort((a, b) => a.stopOrder - b.stopOrder)
                  .map((stop) => (

                    <div
                      key={stop.id}
                      className="flex gap-3 rounded-lg border border-slate-200 p-3"
                    >

                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700">
                        {stop.stopOrder}
                      </div>

                      <div>
                        <p className="font-semibold text-slate-700">
                          {stop.location?.name || "Localidade"}
                        </p>

                        <p className="text-xs text-slate-500">
                          {stop.location?.province}
                          {stop.location?.municipality
                            ? ` - ${stop.location.municipality}`
                            : ""}
                        </p>

                        <div className="mt-2 flex flex-wrap gap-2">

                          {stop.isBoardingAllowed && (
                            <span className="rounded-full bg-green-50 px-2 py-1 text-xs text-green-700">
                              Embarque permitido
                            </span>
                          )}

                          {stop.isDropoffAllowed && (
                            <span className="rounded-full bg-blue-50 px-2 py-1 text-xs text-blue-700">
                              Desembarque permitido
                            </span>
                          )}

                        </div>
                      </div>

                    </div>

                  ))}

              </div>
            </div>

            <button
              onClick={() => setRotaSelecionada(null)}
              className="mt-6 w-full rounded-lg bg-[#103D67] px-5 py-3 font-semibold text-white hover:bg-[#1673B9]"
            >
              Fechar
            </button>

          </div>

        </div>
      )}

    </div>
  );
}
