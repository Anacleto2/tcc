
import { useEffect, useState, type FormEvent } from "react";

interface Veiculo {
  id: string;
  plate: string;
  brand: string;
  model: string;
  manufactureYear: number | null;
  color: string | null;
  passengerCapacity: number;
  status: "ACTIVE" | "INACTIVE";
  createdAt: string;
}

interface FormData {
  plate: string;
  brand: string;
  model: string;
  manufactureYear: string;
  color: string;
  passengerCapacity: string;
  status: "ACTIVE" | "INACTIVE";
}

const formInicial: FormData = {
  plate: "",
  brand: "",
  model: "",
  manufactureYear: "",
  color: "",
  passengerCapacity: "15",
  status: "ACTIVE",
};

export default function Veiculos() {
  const [veiculos, setVeiculos] = useState<Veiculo[]>([]);
  const [formData, setFormData] = useState<FormData>(formInicial);
  const [carregando, setCarregando] = useState(false);
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");
  const [mostrarFormulario, setMostrarFormulario] = useState(false);

  // Listar veículos
  async function listarVeiculos() {
    try {
      setCarregando(true);
      setErro("");

      const response = await api.get("/vehicles");

      const dados = response.data.data ?? response.data;

      setVeiculos(Array.isArray(dados) ? dados : []);
    } catch (error: any) {
      setErro(
        error.response?.data?.message ||
        "Não foi possível carregar os veículos."
      );
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    listarVeiculos();
  }, []);

  // Atualizar campos
  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  // Cadastrar veículo
  async function cadastrarVeiculo(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    try {
      setSalvando(true);
      setErro("");
      setSucesso("");

      const payload = {
        plate: formData.plate.trim().toUpperCase(),
        brand: formData.brand.trim(),
        model: formData.model.trim(),
        manufactureYear: formData.manufactureYear
          ? Number(formData.manufactureYear)
          : null,
        color: formData.color.trim() || null,
        passengerCapacity: Number(formData.passengerCapacity),
        status: formData.status,
      };

      await api.post("/vehicles", payload);

      setSucesso("Veículo cadastrado com sucesso!");
      setFormData(formInicial);
      setMostrarFormulario(false);

      await listarVeiculos();
    } catch (error: any) {
      setErro(
        error.response?.data?.message ||
        "Erro ao cadastrar veículo. Verifica os dados."
      );
    } finally {
      setSalvando(false);
    }
  }

  const ativos = veiculos.filter(
    (v) => v.status === "ACTIVE"
  ).length;

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">

      {/* Cabeçalho */}
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Gestão de Veículos
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Cadastre e acompanhe os veículos da agência Cidrália.
          </p>
        </div>

        <button
          onClick={() => {
            setMostrarFormulario(!mostrarFormulario);
            setErro("");
            setSucesso("");
          }}
          className="rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white transition hover:bg-blue-800"
        >
          {mostrarFormulario ? "Fechar formulário" : "+ Novo veículo"}
        </button>
      </div>

      {/* Mensagens */}
      {erro && (
        <div className="mb-5 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {erro}
        </div>
      )}

      {sucesso && (
        <div className="mb-5 rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-700">
          {sucesso}
        </div>
      )}

      {/* Estatísticas */}
      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Total de veículos</p>
          <h2 className="mt-2 text-3xl font-bold text-slate-800">
            {veiculos.length}
          </h2>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Veículos ativos</p>
          <h2 className="mt-2 text-3xl font-bold text-green-600">
            {ativos}
          </h2>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Veículos inativos</p>
          <h2 className="mt-2 text-3xl font-bold text-red-500">
            {veiculos.length - ativos}
          </h2>
        </div>

      </div>

      {/* Formulário */}
      {mostrarFormulario && (
        <div className="mb-8 rounded-xl border border-slate-200 bg-white p-5 shadow-sm md:p-7">

          <h2 className="mb-6 text-lg font-bold text-slate-800">
            Cadastrar novo veículo
          </h2>

          <form onSubmit={cadastrarVeiculo}>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Matrícula / Placa *
                </label>
                <input
                  name="plate"
                  value={formData.plate}
                  onChange={handleChange}
                  placeholder="LD-00-00-XX"
                  required
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Marca *
                </label>
                <input
                  name="brand"
                  value={formData.brand}
                  onChange={handleChange}
                  placeholder="Ex: Toyota"
                  required
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Modelo *
                </label>
                <input
                  name="model"
                  value={formData.model}
                  onChange={handleChange}
                  placeholder="Ex: Coaster"
                  required
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Ano de fabrico
                </label>
                <input
                  type="number"
                  name="manufactureYear"
                  value={formData.manufactureYear}
                  onChange={handleChange}
                  placeholder="Ex: 2022"
                  min="1900"
                  max={new Date().getFullYear()}
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Cor
                </label>
                <input
                  name="color"
                  value={formData.color}
                  onChange={handleChange}
                  placeholder="Ex: Branco"
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Capacidade de passageiros *
                </label>
                <input
                  type="number"
                  name="passengerCapacity"
                  value={formData.passengerCapacity}
                  onChange={handleChange}
                  min="1"
                  required
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Estado do veículo
                </label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-600"
                >
                  <option value="ACTIVE">Ativo</option>
                  <option value="INACTIVE">Inativo</option>
                </select>
              </div>

            </div>

            <div className="mt-7 flex flex-col-reverse justify-end gap-3 sm:flex-row">

              <button
                type="button"
                onClick={() => setMostrarFormulario(false)}
                className="rounded-lg border border-slate-300 px-6 py-3 font-medium text-slate-600 hover:bg-slate-100"
              >
                Cancelar
              </button>

              <button
                type="submit"
                disabled={salvando}
                className="rounded-lg bg-blue-700 px-6 py-3 font-semibold text-white hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {salvando ? "A cadastrar..." : "Cadastrar veículo"}
              </button>

            </div>

          </form>
        </div>
      )}

      {/* Tabela de veículos */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

        <div className="flex flex-col justify-between gap-3 border-b border-slate-200 p-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-bold text-slate-800">
              Veículos cadastrados
            </h2>
            <p className="text-sm text-slate-500">
              Lista de veículos registados no sistema.
            </p>
          </div>

          <button
            onClick={listarVeiculos}
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50"
          >
            Atualizar lista
          </button>
        </div>

        <div className="overflow-x-auto">

          <table className="w-full min-w-[850px] text-left text-sm">

            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-5 py-4">Matrícula</th>
                <th className="px-5 py-4">Marca</th>
                <th className="px-5 py-4">Modelo</th>
                <th className="px-5 py-4">Ano</th>
                <th className="px-5 py-4">Cor</th>
                <th className="px-5 py-4">Capacidade</th>
                <th className="px-5 py-4">Estado</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">

              {carregando ? (
                <tr>
                  <td colSpan={7} className="py-10 text-center text-slate-500">
                    A carregar veículos...
                  </td>
                </tr>
              ) : veiculos.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-10 text-center text-slate-500">
                    Nenhum veículo cadastrado.
                  </td>
                </tr>
              ) : (
                veiculos.map((veiculo) => (
                  <tr key={veiculo.id} className="hover:bg-slate-50">

                    <td className="px-5 py-4 font-semibold text-slate-800">
                      {veiculo.plate}
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {veiculo.brand}
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {veiculo.model}
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {veiculo.manufactureYear ?? "—"}
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {veiculo.color ?? "—"}
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {veiculo.passengerCapacity} lugares
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          veiculo.status === "ACTIVE"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {veiculo.status === "ACTIVE" ? "Ativo" : "Inativo"}
                      </span>
                    </td>

                  </tr>
                ))
              )}

            </tbody>
          </table>

        </div>
      </div>

    </div>
  );
}
