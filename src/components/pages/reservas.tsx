
import { useState, type ChangeEvent, type FormEvent } from "react";

interface Passageiro {
  nome: string;
  email: string;
  telefone: string;
  documento: string;
}

const precoPorPessoa = 85000;

const lugaresOcupados = [
  "1A", "1C", "2B", "3D",
  "4A", "5F", "6C", "7E"
];

const colunas = ["A", "B", "C", "D", "E", "F"];

const obterDataHoje = () => {
  const hoje = new Date();
  const ano = hoje.getFullYear();
  const mes = String(hoje.getMonth() + 1).padStart(2, "0");
  const dia = String(hoje.getDate()).padStart(2, "0");

  return `${ano}-${mes}-${dia}`;
};

export default function Reserva() {
  const [viajantes, setViajantes] = useState(1);
  const [dataIda, setDataIda] = useState("");
  const [dataVolta, setDataVolta] = useState("");

  const [assentosSelecionados, setAssentosSelecionados] =
    useState<string[]>([]);

  const [passageiro, setPassageiro] = useState<Passageiro>({
    nome: "",
    email: "",
    telefone: "",
    documento: "",
  });

  const [erro, setErro] = useState("");

  const total = viajantes * precoPorPessoa;

  const formatarPreco = (valor: number) => {
    return new Intl.NumberFormat("pt-AO", {
      style: "currency",
      currency: "AOA",
      maximumFractionDigits: 0,
    }).format(valor);
  };

  const handlePassageiro = (e: ChangeEvent<HTMLInputElement>) => {
    setPassageiro({
      ...passageiro,
      [e.target.name]: e.target.value,
    });
  };

  const alterarViajantes = (quantidade: number) => {
    if (quantidade < 1 || quantidade > 6) return;

    setViajantes(quantidade);

    setAssentosSelecionados((atuais) =>
      atuais.slice(0, quantidade)
    );
  };

  const selecionarAssento = (assento: string) => {
    setErro("");

    if (lugaresOcupados.includes(assento)) return;

    if (assentosSelecionados.includes(assento)) {
      setAssentosSelecionados((atuais) =>
        atuais.filter((item) => item !== assento)
      );
      return;
    }

    if (assentosSelecionados.length >= viajantes) {
      setErro(`Pode selecionar apenas ${viajantes} assento(s).`);
      return;
    }

    setAssentosSelecionados((atuais) => [
      ...atuais,
      assento,
    ]);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErro("");

    if (!dataIda) {
      setErro("Selecione a data de ida.");
      return;
    }

    if (dataVolta && dataVolta < dataIda) {
      setErro("A data de volta não pode ser anterior à ida.");
      return;
    }

    if (assentosSelecionados.length !== viajantes) {
      setErro(`Selecione ${viajantes} assento(s) para continuar.`);
      return;
    }

    const dadosReserva = {
      viagem: "Benguela - Luanda",
      dataIda,
      dataVolta,
      viajantes,
      passageiro,
      assentos: assentosSelecionados,
      total,
    };

    console.log("Reserva:", dadosReserva);

    alert("Reserva realizada com sucesso!");
  };

  const inputClass =
    "w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-700 outline-none transition focus:border-[#1673B9] focus:ring-2 focus:ring-blue-100 placeholder:text-gray-400";

  const labelClass =
    "mb-2 block text-sm font-semibold text-gray-700";

  return (
    <div className="min-h-screen bg-gray-50">

      {/* CABEÇALHO */}
      <header className="sticky top-0 z-50 border-b border-gray-200 bg-white shadow-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">

          <a
            href="/"
            className="flex items-center gap-2 text-xl font-extrabold tracking-wide text-[#103D67]"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#103D67] text-xl text-white">
              ✈
            </span>
            CIDRÁLIA
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            <a href="/" className="text-sm font-medium text-gray-600 transition hover:text-[#1673B9]">
              Início
            </a>

            <a href="/destinos" className="text-sm font-medium text-gray-600 transition hover:text-[#1673B9]">
              Destinos
            </a>

            <a href="/login" className="text-sm font-medium text-gray-600 transition hover:text-[#1673B9]">
              Entrar
            </a>

            <a
              href="/register"
              className="rounded-lg bg-[#1673B9] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#103D67]"
            >
              Cadastrar
            </a>
          </nav>

          <a
            href="/login"
            className="rounded-lg bg-[#1673B9] px-4 py-2 text-sm font-semibold text-white md:hidden"
          >
            Entrar
          </a>
        </div>
      </header>

      {/* CONTEÚDO */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

        {/* TÍTULO */}
        <div className="mb-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-[#1673B9]">
            CIDRÁLIA | Agenda
          </p>

          <h1 className="text-2xl font-bold text-[#103D67] sm:text-3xl">
            Faça a sua Agenda
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Preencha os seus dados e escolha o seu lugar para viajar.
          </p>
        </div>

        <form
          className="grid grid-cols-1 items-start gap-8 lg:grid-cols-3"
          onSubmit={handleSubmit}
        >

          {/* FORMULÁRIO PRINCIPAL */}
          <main className="space-y-7 lg:col-span-2">

            {/* DETALHES DA VIAGEM */}
            <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-7">

              <div className="mb-6 flex items-center gap-3 border-b border-gray-100 pb-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-xl">
                  ✈️
                </div>

                <div>
                  <h2 className="text-lg font-bold text-[#103D67]">
                    Detalhes da Viagem
                  </h2>

                  <p className="text-xs text-gray-500">
                    Informe os dados da sua viagem.
                  </p>
                </div>
              </div>

              <div className="space-y-5">

                <div>
                  <label className={labelClass}>
                    Número de Viajantes
                  </label>

                  <input
                    type="number"
                    min="1"
                    max="6"
                    value={viajantes}
                    onChange={(e) =>
                      alterarViajantes(Number(e.target.value))
                    }
                    className={inputClass}
                    required
                  />

                  <p className="mt-1 text-xs text-gray-400">
                    Máximo de 6 viajantes por agenda.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                  <div>
                    <label className={labelClass}>
                      Data de Ida
                    </label>

                    <input
                      type="date"
                      value={dataIda}
                      min={obterDataHoje()}
                      onChange={(e) => setDataIda(e.target.value)}
                      className={inputClass}
                      required
                    />
                  </div>

                  <div>
                    <label className={labelClass}>
                      Data de Volta
                    </label>

                    <input
                      type="date"
                      value={dataVolta}
                      min={dataIda || obterDataHoje()}
                      onChange={(e) => setDataVolta(e.target.value)}
                      className={inputClass}
                    />
                  </div>

                </div>
              </div>
            </section>

            {/* DADOS PESSOAIS */}
            <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-7">

              <div className="mb-6 flex items-center gap-3 border-b border-gray-100 pb-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-xl">
                  👤
                </div>

                <div>
                  <h2 className="text-lg font-bold text-[#103D67]">
                    Dados Pessoais
                  </h2>

                  <p className="text-xs text-gray-500">
                    Preencha os dados do passageiro responsável.
                  </p>
                </div>
              </div>

              <div className="space-y-5">

                <div>
                  <label className={labelClass}>
                    Nome Completo
                  </label>

                  <input
                    type="text"
                    name="nome"
                    placeholder="Como aparece no documento"
                    value={passageiro.nome}
                    onChange={handlePassageiro}
                    className={inputClass}
                    required
                  />
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                  <div>
                    <label className={labelClass}>
                      Email
                    </label>

                    <input
                      type="email"
                      name="email"
                      placeholder="seu@email.com"
                      value={passageiro.email}
                      onChange={handlePassageiro}
                      className={inputClass}
                      required
                    />
                  </div>

                  <div>
                    <label className={labelClass}>
                      Telefone
                    </label>

                    <input
                      type="tel"
                      name="telefone"
                      placeholder="+244 900 000 000"
                      value={passageiro.telefone}
                      onChange={handlePassageiro}
                      className={inputClass}
                      required
                    />
                  </div>

                </div>

                <div>
                  <label className={labelClass}>
                    Número do Documento
                  </label>

                  <input
                    type="text"
                    name="documento"
                    placeholder="Número do BI ou Passaporte"
                    value={passageiro.documento}
                    onChange={handlePassageiro}
                    className={inputClass}
                    required
                  />
                </div>

              </div>
            </section>

            {/* ESCOLHA DE ASSENTOS */}
            <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-7">

              <div className="mb-5 flex items-center gap-3 border-b border-gray-100 pb-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-xl">
                  💺
                </div>

                <div>
                  <h2 className="text-lg font-bold text-[#103D67]">
                    Escolha o seu Assento
                  </h2>

                  <p className="text-xs text-gray-500">
                    Selecione os lugares onde pretende viajar.
                  </p>
                </div>
              </div>

              <p className="mb-5 text-sm text-gray-600">
                Pode escolher até{" "}
                <strong className="text-[#1673B9]">
                  {viajantes} assento(s)
                </strong>.
              </p>

              {/* LEGENDA */}
              <div className="mb-6 flex flex-wrap gap-4 text-xs font-medium text-gray-600">

                <span className="flex items-center gap-2">
                  <span className="h-4 w-4 rounded bg-gray-100 ring-1 ring-gray-300" />
                  Disponível
                </span>

                <span className="flex items-center gap-2">
                  <span className="h-4 w-4 rounded bg-[#1673B9]" />
                  Selecionado
                </span>

                <span className="flex items-center gap-2">
                  <span className="h-4 w-4 rounded bg-red-400" />
                  Ocupado
                </span>

              </div>

              {/* MAPA DO AUTOCARRO */}
              <div className="mx-auto max-w-md rounded-3xl border-2 border-gray-200 bg-gray-50 p-3 sm:p-5">

                {/* FRENTE */}
                <div className="mb-6 flex items-center justify-between rounded-xl bg-[#103D67] px-3 py-4 text-xs font-bold text-white sm:px-5">
                  <span>🚍 FRENTE DO AUTOCARRO</span>
                  <span>VOLANTE</span>
                </div>

                {/* ASSENTOS */}
                <div className="space-y-3">

                  {Array.from({ length: 8 }, (_, index) => {
                    const numero = index + 1;

                    return (
                      <div
                        className="flex items-center justify-center gap-2 sm:gap-4"
                        key={numero}
                      >

                        <span className="w-5 text-center text-xs font-bold text-gray-400">
                          {numero}
                        </span>

                        {/* LADO ESQUERDO */}
                        <div className="flex gap-1.5 sm:gap-2">
                          {colunas.slice(0, 3).map((coluna) => {
                            const assento = `${numero}${coluna}`;

                            const ocupado =
                              lugaresOcupados.includes(assento);

                            const selecionado =
                              assentosSelecionados.includes(assento);

                            return (
                              <button
                                key={assento}
                                type="button"
                                disabled={ocupado}
                                className={`flex h-10 w-9 items-center justify-center rounded-lg text-xs font-bold transition sm:h-11 sm:w-11 ${
                                  ocupado
                                    ? "cursor-not-allowed bg-red-400 text-white opacity-80"
                                    : selecionado
                                    ? "bg-[#1673B9] text-white shadow-md ring-2 ring-blue-200"
                                    : "border border-gray-300 bg-white text-[#103D67] hover:border-[#1673B9] hover:bg-blue-50"
                                }`}
                                onClick={() => selecionarAssento(assento)}
                                title={`Assento ${assento}`}
                              >
                                {coluna}
                              </button>
                            );
                          })}
                        </div>

                        {/* CORREDOR */}
                        <div className="w-5 text-center text-[9px] text-gray-300 sm:w-8">
                          |
                        </div>

                        {/* LADO DIREITO */}
                        <div className="flex gap-1.5 sm:gap-2">
                          {colunas.slice(3, 6).map((coluna) => {
                            const assento = `${numero}${coluna}`;

                            const ocupado =
                              lugaresOcupados.includes(assento);

                            const selecionado =
                              assentosSelecionados.includes(assento);

                            return (
                              <button
                                key={assento}
                                type="button"
                                disabled={ocupado}
                                className={`flex h-10 w-9 items-center justify-center rounded-lg text-xs font-bold transition sm:h-11 sm:w-11 ${
                                  ocupado
                                    ? "cursor-not-allowed bg-red-400 text-white opacity-80"
                                    : selecionado
                                    ? "bg-[#1673B9] text-white shadow-md ring-2 ring-blue-200"
                                    : "border border-gray-300 bg-white text-[#103D67] hover:border-[#1673B9] hover:bg-blue-50"
                                }`}
                                onClick={() => selecionarAssento(assento)}
                                title={`Assento ${assento}`}
                              >
                                {coluna}
                              </button>
                            );
                          })}
                        </div>

                      </div>
                    );
                  })}

                </div>

                {/* FUNDO */}
                <div className="mt-6 rounded-xl border border-gray-200 bg-gray-200 py-3 text-center text-xs font-bold tracking-widest text-gray-500">
                  FIM DO AUTOCARRO
                </div>

              </div>

              {/* ASSENTOS ESCOLHIDOS */}
              <div className="mt-6 rounded-xl bg-blue-50 p-4">

                <p className="mb-2 text-sm font-bold text-[#103D67]">
                  Seus assentos:
                </p>

                <p className="text-sm text-gray-600">
                  {assentosSelecionados.length > 0
                    ? assentosSelecionados.join(", ")
                    : "Nenhum assento selecionado"}
                </p>

              </div>

            </section>

            {/* MENSAGEM DE ERRO */}
            {erro && (
              <div className="flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-600">
                <span>⚠️</span>
                {erro}
              </div>
            )}

            {/* CONFIRMAR */}
            <button
              type="submit"
              className="w-full rounded-xl bg-[#1673B9] px-6 py-4 font-bold text-white shadow-md transition hover:bg-[#103D67] hover:shadow-lg active:scale-[0.99]"
            >
              Confirmar a sua Agenda 
            </button>

          </main>

          {/* RESUMO DA Agenda */}
          <aside className="sticky top-24 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-7 lg:col-span-1">

            <h2 className="mb-5 text-xl font-bold text-[#103D67]">
              Resumo da Agenda
            </h2>

            {/* DESTINO */}
            <div className="relative mb-5 flex min-h-40 flex-col justify-end overflow-hidden rounded-xl bg-gradient-to-br from-[#103D67] via-[#1673B9] to-blue-400 p-5 text-white">

              <span className="mb-3 text-4xl">✈️</span>

              <p className="text-xs font-semibold uppercase tracking-widest text-blue-100">
                Sua próxima viagem
              </p>

              <h3 className="mt-1 text-xl font-extrabold">
                BENGUELA → LUANDA
              </h3>

              <p className="mt-1 text-sm text-blue-100">
                Angola
              </p>

            </div>

            <div className="mb-5 space-y-4">

              <div className="flex items-center justify-between gap-3 border-b border-gray-100 pb-3">
                <span className="text-sm text-gray-500">
                  Data de ida
                </span>

                <strong className="text-right text-sm text-gray-800">
                  {dataIda || "Não selecionada"}
                </strong>
              </div>

              <div className="flex items-center justify-between gap-3 border-b border-gray-100 pb-3">
                <span className="text-sm text-gray-500">
                  Data de volta
                </span>

                <strong className="text-right text-sm text-gray-800">
                  {dataVolta || "Não selecionada"}
                </strong>
              </div>

              <div className="flex items-center justify-between gap-3 border-b border-gray-100 pb-3">
                <span className="text-sm text-gray-500">
                  Viajantes
                </span>

                <strong className="text-sm text-gray-800">
                  {viajantes}
                </strong>
              </div>

              <div className="flex items-start justify-between gap-3 border-b border-gray-100 pb-3">
                <span className="text-sm text-gray-500">
                  Assentos
                </span>

                <strong className="max-w-36 text-right text-sm text-gray-800">
                  {assentosSelecionados.join(", ") || "Por selecionar"}
                </strong>
              </div>

              <div className="flex items-center justify-between gap-3">
                <span className="text-sm text-gray-500">
                  Preço por pessoa
                </span>

                <strong className="text-sm text-gray-800">
                  {formatarPreco(precoPorPessoa)}
                </strong>
              </div>

            </div>

            {/* TOTAL */}
            <div className="rounded-xl bg-[#103D67] p-5 text-white">

              <p className="text-sm text-blue-100">
                Valor total da reserva
              </p>

              <p className="mt-2 text-2xl font-extrabold">
                {formatarPreco(total)}
              </p>

              <p className="mt-1 text-xs text-blue-200">
                {viajantes} viajante(s) × {formatarPreco(precoPorPessoa)}
              </p>

            </div>

            {/* NOTA */}
            <div className="mt-5 flex gap-3 rounded-xl bg-green-50 p-4">

              <span className="text-lg text-green-600">
                ✓
              </span>

              <p className="text-xs leading-relaxed text-green-700">
                Verifique os seus dados e os assentos antes de confirmar a sua agenda.
              </p>

            </div>

          </aside>

        </form>
      </div>

      {/* RODAPÉ */}
      <footer className="mt-12 bg-[#103D67] px-5 py-6 text-center text-sm text-blue-100">
        © {new Date().getFullYear()} CIDRÁLIA - Agência de Viagens.
        Todos os direitos Agendamentos.
      </footer>

    </div>
  );
}
