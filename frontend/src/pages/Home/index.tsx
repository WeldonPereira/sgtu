import {
  GraduationCap,
  FileText,
  CheckCircle,
  CreditCard,
  ArrowRight,
  Bus,
  LayoutDashboard,
  ShieldCheck,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";

export function Home() {
  const navigate = useNavigate();
  const { isAuthenticated, isAdmin } = useAuth();

  return (
    <main>
      <section className="bg-linear-to-br from-municipal-green to-[#1a4d23] text-white py-20 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <div className="flex justify-center mb-6">
            <div className="bg-municipal-yellow rounded-full p-4">
              <Bus className="text-municipal-green" size={48} />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
            Transporte Universitário <br />
            <span className="text-municibg-municipal-yellow">
              Fácil e Digital
            </span>
          </h1>
          <p className="text-lg md:text-xl text-green-100 mb-8 max-w-2xl mx-auto">
            Solicite sua carteirinha de transporte universitário de forma
            rápida, segura e totalmente online pela Prefeitura Municipal.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {!isAuthenticated ? (
              <>
                <button
                  onClick={() => navigate("/register")}
                  className="bg-municipal-yellow text-municipal-green font-bold px-8 py-3 rounded-lg hover:bg-yellow-400 transition-colors flex items-center justify-center gap-2 text-lg"
                >
                  Solicitar Carteirinha
                  <ArrowRight size={20} />
                </button>
                <button
                  onClick={() => navigate("/login")}
                  className="border-2 border-white text-white font-bold px-8 py-3 rounded-lg hover:bg-white hover:text-municipal-green transition-colors text-lg"
                >
                  Já tenho conta
                </button>
              </>
            ) : isAdmin ? (
              <button
                onClick={() => navigate("/admin")}
                className="bg-municipal-yellow text-municipal-green font-bold px-8 py-3 rounded-lg hover:bg-yellow-400 transition-colors flex items-center justify-center gap-2 text-lg"
              >
                <ShieldCheck size={20} />
                Ir para o Painel Admin
              </button>
            ) : (
              <button
                onClick={() => navigate("/dashboard")}
                className="bg-municipal-yellow text-municipal-green font-bold px-8 py-3 rounded-lg hover:bg-yellow-400 transition-colors flex items-center justify-center gap-2 text-lg"
              >
                <LayoutDashboard size={20} />
                Ir para o Dashboard
              </button>
            )}
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-municipal-green mb-2">
            Como Funciona?
          </h2>
          <p className="text-center text-gray-500 mb-12">
            Processo simples em apenas 4 passos
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, index) => (
              <div
                key={index}
                className="flex flex-col items-center text-center p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="bg-primary-50 rounded-full p-4 mb-4">
                  <step.icon className="text-municipal-green" size={32} />
                </div>
                <span className="text-municibg-municipal-yellow font-bold text-sm mb-1">
                  PASSO {index + 1}
                </span>
                <h3 className="font-bold text-gray-800 mb-2">{step.title}</h3>
                <p className="text-gray-500 text-sm">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-[#f8fafc]">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-municipal-green mb-2">
            Benefícios do Sistema
          </h2>
          <p className="text-center text-gray-500 mb-12">
            Tudo que você precisa em um só lugar
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-sm border-l-4 border-municipal-green hover:shadow-md transition-shadow"
              >
                <div className="bg-primary-50 rounded-full p-3 w-fit mb-4">
                  <benefit.icon className="text-municipal-green" size={24} />
                </div>
                <h3 className="font-bold text-gray-800 mb-2">
                  {benefit.title}
                </h3>
                <p className="text-gray-500 text-sm">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-munitext-municipal-green py-16 px-4 text-white text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold mb-4">
            {isAuthenticated
              ? "Bem-vindo de volta ao SGTU!"
              : "Pronto para solicitar sua carteirinha?"}
          </h2>
          <p className="text-green-100 mb-8 text-lg">
            {isAuthenticated
              ? "Acesse seu painel para acompanhar sua solicitação."
              : "Crie sua conta agora e tenha acesso ao transporte universitário municipal."}
          </p>
          {!isAuthenticated ? (
            <button
              onClick={() => navigate("/register")}
              className="bg-municipal-yellow text-municipal-green font-bold px-10 py-4 rounded-lg hover:bg-yellow-400 transition-colors text-lg flex items-center gap-2 mx-auto"
            >
              Criar minha conta
              <ArrowRight size={20} />
            </button>
          ) : isAdmin ? (
            <button
              onClick={() => navigate("/admin")}
              className="bg-municipal-yellow text-municipal-green font-bold px-10 py-4 rounded-lg hover:bg-yellow-400 transition-colors text-lg flex items-center gap-2 mx-auto"
            >
              <ShieldCheck size={20} />
              Acessar Painel Admin
            </button>
          ) : (
            <button
              onClick={() => navigate("/dashboard")}
              className="bg-municipal-yellow text-municipal-green font-bold px-10 py-4 rounded-lg hover:bg-yellow-400 transition-colors text-lg flex items-center gap-2 mx-auto"
            >
              <LayoutDashboard size={20} />
              Acessar meu Dashboard
            </button>
          )}
        </div>
      </section>

      <footer className="bg-[#1a4d23] text-green-200 text-center py-6 px-4">
        <p className="text-sm">
          © {new Date().getFullYear()} Prefeitura Municipal — SGTU. Todos os
          direitos reservados.
        </p>
        <div className="w-full bg-municipal-yellow h-1 mt-4" />
      </footer>
    </main>
  );
}

const steps = [
  {
    icon: GraduationCap,
    title: "Cadastre-se",
    description: "Crie sua conta com seus dados pessoais de forma rápida.",
  },
  {
    icon: FileText,
    title: "Envie os Documentos",
    description: "Anexe os documentos obrigatórios diretamente pelo sistema.",
  },
  {
    icon: CheckCircle,
    title: "Aguarde a Análise",
    description: "A prefeitura analisa sua solicitação em poucos dias úteis.",
  },
  {
    icon: CreditCard,
    title: "Acesse sua Carteirinha",
    description: "Com a aprovação, acesse sua carteirinha digital com QR Code.",
  },
];

const benefits = [
  {
    icon: FileText,
    title: "100% Online",
    description:
      "Sem filas ou deslocamentos. Todo o processo é feito pelo computador ou celular.",
  },
  {
    icon: CheckCircle,
    title: "Acompanhamento em Tempo Real",
    description:
      "Acompanhe o status da sua solicitação a qualquer momento pelo sistema.",
  },
  {
    icon: CreditCard,
    title: "Carteirinha Digital",
    description:
      "Carteirinha com QR Code para validação rápida e segura nos pontos de transporte.",
  },
];
