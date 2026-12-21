
import { useState, type ChangeEvent, type FormEvent } from "react";
import { api } from "../../api";

interface FormData {
  nome: string;
  email: string;
  phone:string;
  senha: string;
  confirmarSenha: string;
}

export default function CriacaoDeConta() {
  const [formData, setFormData] = useState<FormData>({
    nome: "",
    email: "",
    phone:"",
    senha: "",
    confirmarSenha: "",
  });

  const [erro, setErro] = useState<string>("");

  const resetInputs = ()=>{
    setFormData({
      nome: "",
      email: "",
      senha: "",
      confirmarSenha: "",
      phone:"",
    });
  }

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async(e:any) => {
    e.preventDefault();
    setErro("");

    if (formData.senha !== formData.confirmarSenha) {
      setErro("As senhas não coincidem!");
      return;
    }

    if (formData.senha.length < 8) {
      setErro("A senha deve ter pelo menos 8 caracteres.");
      return;
    }

    const payload = {
      fullName: formData.nome,
      email: formData.email,
      phone: formData.phone,
      password: formData.senha
    }

    await api.post("auth/register", payload)

    alert("Conta criada com sucesso")


resetInputs();
    
  };

  const inputClass =
    "w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-3 text-sm text-gray-700 outline-none transition duration-200 focus:border-[#1673B9] focus:bg-white focus:ring-2 focus:ring-blue-100 placeholder:text-gray-400";

  const labelClass =
    "mb-2 block text-sm font-semibold text-gray-700";

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[#103D67] via-[#1673B9] to-blue-400 px-4 py-10">

      {/* CARTÃO DE REGISTO */}
      <div className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl">

        {/* CABEÇALHO */}
        <div className="bg-[#103D67] px-6 py-8 text-center">

          <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-3xl shadow-lg">
            ✈️
          </div>

          <h1 className="text-3xl font-extrabold tracking-wider text-white">
            CIDRÁLIA
          </h1>

          <p className="mt-2 text-sm text-blue-100">
            Agência de Viagens
          </p>

        </div>

        {/* CONTEÚDO */}
        <div className="px-6 py-8 sm:px-8">

          <div className="mb-7 text-center">

            <h2 className="text-2xl font-bold text-[#103D67]">
              Criar uma conta
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Preencha os seus dados para começar a viajar connosco.
            </p>

          </div>

          {/* FORMULÁRIO */}
          <form onSubmit={handleSubmit} className="space-y-5">

            {/* NOME */}
            <div>
              <label className={labelClass}>
                Nome completo
              </label>

              <input
                type="text"
                name="nome"
                placeholder="Digite o seu nome completo"
                value={formData.nome}
                onChange={handleChange}
                className={inputClass}
                required
              />
            </div>

            <div>
              <label className={labelClass}>
                E-mail
              </label>

              <input
                type="email"
                name="email"
                placeholder="exemplo@email.com"
                value={formData.email}
                onChange={handleChange}
                className={inputClass}
                required
              />
            </div>

            {/* Telefone */}
            <div>
              <label className={labelClass}>
                Telefone
              </label>

              <input
                type="text"
                name="phone"
                placeholder="insere o seu telemovel"
                value={formData.phone}
                onChange={handleChange}
                className={inputClass}
                required
              />
            </div>
            

            {/* SENHA */}
            <div>
              <label className={labelClass}>
                Senha
              </label>

              <input
                type="password"
                name="senha"
                placeholder="Digite a sua senha"
                value={formData.senha}
                onChange={handleChange}
                className={inputClass}
                minLength={8}
                required
              />

              <p className="mt-1 text-xs text-gray-400">
                A senha deve conter pelo menos 8 caracteres.
              </p>
            </div>

            {/* CONFIRMAR SENHA */}
            <div>
              <label className={labelClass}>
                Confirmação de senha
              </label>

              <input
                type="password"
                name="confirmarSenha"
                placeholder="Confirme a sua senha"
                value={formData.confirmarSenha}
                onChange={handleChange}
                className={inputClass}
                required
              />
            </div>

            {/* ERRO */}
            {erro && (
              <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm font-medium text-red-600">
                <span>⚠️</span>
                {erro}
              </div>
            )}

            {/* BOTÃO */}
            <button
              type="submit"
              className="w-full rounded-lg bg-[#1673B9] px-4 py-3.5 font-bold text-white shadow-md transition duration-300 hover:bg-[#103D67] hover:shadow-lg active:scale-[0.98]"
            >
              Criar Conta →
            </button>

          </form>

          {/* LOGIN */}
          <div className="mt-7 border-t border-gray-100 pt-6 text-center">

            <p className="text-sm text-gray-500">
              Já possui uma conta?

              <a
                href="/login"
                className="ml-1 font-bold text-[#1673B9] transition hover:text-[#103D67] hover:underline"
              >
                Iniciar sessão
              </a>
            </p>

          </div>

        </div>

        {/* RODAPÉ */}
        <div className="bg-gray-50 px-6 py-4 text-center">
          <p className="text-xs text-gray-400">
            © {new Date().getFullYear()} CIDRÁLIA. Todos os direitos reservados.
          </p>
        </div>

      </div>

    </div>
  );
}
