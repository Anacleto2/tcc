
import { useEffect, useState } from "react";
import { api } from "../../api";

interface Location {
  id: string;
  name: string;
  province: string;
  municipality?: string | null;
  status: "ACTIVE" | "INACTIVE";
  createdAt: string;
  updatedAt: string;
}

interface LocationForm {
  name: string;
  province: string;
  municipality: string;
  status: "ACTIVE" | "INACTIVE";
}

const initialForm: LocationForm = {
  name: "",
  province: "",
  municipality: "",
  status: "ACTIVE",
};

export default function Rotas() {
  const [locations, setLocations] = useState<Location[]>([]);
  const [form, setForm] = useState<LocationForm>(initialForm);
  const [pesquisa, setPesquisa] = useState("");
  const [filtroEstado, setFiltroEstado] = useState("TODOS");
  const [modalAberto, setModalAberto] = useState(false);
  const [editando, setEditando] = useState<string | null>(null);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState("");

  // Listar localidades
  async function carregarLocations() {
    try {
      setCarregando(true);
      setErro("");

      const response = await api.get("/locations"); 
      setLocations(response.data.data);
    } catch (error) {
      console.error(error);
      setErro("Não foi possível carregar as localidades.");
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarLocations();
  }, []);

  // Abrir formulário
  function abrirModal(location?: Location) {
    if (location) {
      setEditando(location.id);
      setForm({
        name: location.name,
        province: location.province,
        municipality: location.municipality || "",
        status: location.status,
      });
    } else {
      setEditando(null);
      setForm(initialForm);
    }

    setModalAberto(true);
  }

  // Guardar localidade
  async function guardarLocation(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    try {
      setErro("");

      if (editando) {
        await api.patch(`/locations/${editando}`, form);
      } else {
        const payload = {
          name: form.name,
          province: form.province,
          municipality: form.municipality
        }
        await api.post("/locations", payload);
      }

      setModalAberto(false);
      setForm(initialForm);
      setEditando(null);
      carregarLocations();
    } catch (error) {
      console.error(error);
      setErro("Erro ao guardar a localidade. Verifica os dados.");
    }
  }

  // Eliminar localidade
  async function eliminarLocation(id: string) {
    const confirmar = window.confirm(
      "Tens a certeza de que desejas eliminar esta localidade?"
    );

    if (!confirmar) return;

    try {
      await api.delete(`/locations/${id}`);
      carregarLocations();
    } catch (error) {
      console.error(error);
      setErro("Não foi possível eliminar a localidade.");
    }
  }

  // Pesquisar e filtrar
  const locationsFiltradas = locations?.filter((location) => {
    const correspondePesquisa =
      location.name.toLowerCase().includes(pesquisa.toLowerCase()) ||
      location.province.toLowerCase().includes(pesquisa.toLowerCase()) ||
      (location.municipality || "")
        .toLowerCase()
        .includes(pesquisa.toLowerCase());

    const correspondeEstado =
      filtroEstado === "TODOS" || location.status === filtroEstado;

    return correspondePesquisa && correspondeEstado;
  });

  const totalAtivas = locations.filter(
    (location) => location.status === "ACTIVE"
  ).length;

  const totalInativas = locations.filter(
    (location) => location.status === "INACTIVE"
  ).length;

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">
      {/* Cabeçalho */}
      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="text-2xl font-bold text-[#103D67]">
            Gestão de Rotas
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Gere as localidades utilizadas nas rotas da Cidrália.
          </p>
        </div>

        <button
          onClick={() => abrirModal()}
          className="rounded-lg bg-[#103D67] px-5 py-3 font-semibold text-white transition hover:bg-[#1673B9]"
        >
          + Adicionar localidade
        </button>
      </div>

      {/* Indicadores */}
      <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Total de localidades</p>
          <h2 className="mt-2 text-3xl font-bold text-[#103D67]">
            {locations.length}
          </h2>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Localidades activas</p>
          <h2 className="mt-2 text-3xl font-bold text-green-600">
            {totalAtivas}
          </h2>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Localidades inativas</p>
          <h2 className="mt-2 text-3xl font-bold text-red-500">
            {totalInativas}
          </h2>
        </div>
      </div>

      {/* Pesquisa e filtros */}
      <div className="mb-5 flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm md:flex-row">
        <input
          type="text"
          placeholder="Pesquisar por localidade, província ou município..."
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
          <option value="ACTIVE">Ativas</option>
          <option value="INACTIVE">Inativas</option>
        </select>
      </div>

      {erro && (
        <div className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
          {erro}
        </div>
      )}

      {/* Tabela */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 px-5 py-4">
          <h2 className="font-bold text-[#103D67]">
            Lista de localidades
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-5 py-4">Localidade</th>
                <th className="px-5 py-4">Província</th>
                <th className="px-5 py-4">Município</th>
                <th className="px-5 py-4">Estado</th>
                <th className="px-5 py-4 text-center">Acções</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {carregando ? (
                <tr>
                  <td colSpan={5} className="px-5 py-10 text-center text-slate-500">
                    A carregar localidades...
                  </td>
                </tr>
              ) : locationsFiltradas.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-5 py-10 text-center text-slate-500">
                    Nenhuma localidade encontrada.
                  </td>
                </tr>
              ) : (
                locationsFiltradas.map((location) => (
                  <tr key={location.id} className="transition hover:bg-slate-50">
                    <td className="px-5 py-4 font-semibold text-slate-700">
                      {location.name}
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {location.province}
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {location.municipality || "—"}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          location.status === "ACTIVE"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {location.status === "ACTIVE" ? "Ativa" : "Inativa"}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex justify-center gap-2">
                        <button
                          onClick={() => abrirModal(location)}
                          className="rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700 hover:bg-blue-100"
                        >
                          Editar
                        </button>

                        <button
                          onClick={() => eliminarLocation(location.id)}
                          className="rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-100"
                        >
                          Eliminar
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {modalAberto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-xl font-bold text-[#103D67]">
                {editando ? "Editar localidade" : "Adicionar localidade"}
              </h2>

              <button
                onClick={() => setModalAberto(false)}
                className="text-2xl text-slate-400 hover:text-red-500"
              >
                ×
              </button>
            </div>

            <form onSubmit={guardarLocation} className="space-y-4">
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">
                  Nome da localidade
                </label>
                <input
                  required
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  placeholder="Ex.: Benguela"
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-[#1673B9]"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">
                  Província
                </label>
                <input
                  required
                  value={form.province}
                  onChange={(e) =>
                    setForm({ ...form, province: e.target.value })
                  }
                  placeholder="Ex.: Benguela"
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-[#1673B9]"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">
                  Município
                </label>
                <input
                  value={form.municipality}
                  onChange={(e) =>
                    setForm({ ...form, municipality: e.target.value })
                  }
                  placeholder="Ex.: Lobito"
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-[#1673B9]"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">
                  Estado
                </label>
                <select
                  value={form.status}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      status: e.target.value as LocationForm["status"],
                    })
                  }
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-[#1673B9]"
                >
                  <option value="ACTIVE">Ativa</option>
                  <option value="INACTIVE">Inativa</option>
                </select>
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setModalAberto(false)}
                  className="rounded-lg border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Cancelar
                </button>

                <button
                  type="submit"
                  className="rounded-lg bg-[#103D67] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1673B9]"
                >
                  {editando ? "Guardar alterações" : "Adicionar"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
