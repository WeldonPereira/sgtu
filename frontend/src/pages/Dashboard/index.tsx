import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import { getMyRequest } from "../../services/requestService";
import { StatusBadge } from "../../components/layout/StatusBadge";
import {
  FileText,
  CreditCard,
  PlusCircle,
  Clock,
  User,
  MapPin,
  AlertCircle,
  Loader2,
} from "lucide-react";

interface Request {
  _id: string;
  name: string;
  university: string;
  shift: string;
  status: "pendente" | "aprovado" | "recusado";
  rejectionReason?: string;
  year: number;
  createdAt: string;
}

export function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [request, setRequest] = useState<Request | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMyRequest()
      .then((data) => setRequest(data))
      .catch(() => setRequest(null))
      .finally(() => setLoading(false));
  }, []);

  const shiftLabel: Record<string, string> = {
    manha: "Manhã",
    noite: "Noite",
    fim_semana: "Fim de Semana",
  };

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-800">
            Olá, {user?.name.split(" ")[0]}!
          </h1>
          <p className="text-gray-500 mt-1">Bem-vindo ao seu painel do SGTU</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-center gap-4">
            <div className="bg-primary-50 rounded-full p-3">
              <User className="text-municipal-green" size={24} />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium">Nome</p>
              <p className="font-semibold text-gray-800">{user?.name}</p>
            </div>
          </div>

          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-center gap-4">
            <div className="bg-primary-50 rounded-full p-3">
              <MapPin className="text-municipal-green" size={24} />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium">Localização</p>
              <p className="font-semibold text-gray-800">
                {user?.neighborhood}, {user?.city}
              </p>
            </div>
          </div>

          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-center gap-4">
            <div className="bg-primary-50 rounded-full p-3">
              <Clock className="text-municipal-green" size={24} />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium">
                Status da Conta
              </p>
              <p className="font-semibold text-municipal-green">Ativa</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
              <FileText className="text-municipal-green" size={20} />
              Minha Solicitação
            </h2>
          </div>

          {loading ? (
            <div className="flex justify-center items-center py-12">
              <Loader2
                className="animate-spin text-municipal-green"
                size={32}
              />
            </div>
          ) : request ? (
            <div className="flex flex-col gap-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-[#f8fafc] rounded-xl border border-gray-100">
                <div>
                  <p className="text-xs text-gray-500">Nome</p>
                  <p className="font-semibold text-gray-800">{request.name}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Faculdade</p>
                  <p className="font-semibold text-gray-800">
                    {request.university}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Turno</p>
                  <p className="font-semibold text-gray-800">
                    {shiftLabel[request.shift] || request.shift}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Ano</p>
                  <p className="font-semibold text-gray-800">{request.year}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Data de Envio</p>
                  <p className="font-semibold text-gray-800">
                    {new Date(request.createdAt).toLocaleDateString("pt-BR")}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Status</p>
                  <StatusBadge status={request.status} />
                </div>
              </div>

              {request.status === "recusado" && request.rejectionReason && (
                <div className="flex items-start gap-3 bg-red-50 border border-red-200 rounded-xl p-4">
                  <AlertCircle className="text-red-500 mt-0.5" size={20} />
                  <div>
                    <p className="text-sm font-semibold text-red-700">
                      Motivo da Recusa
                    </p>
                    <p className="text-sm text-red-600 mt-1">
                      {request.rejectionReason}
                    </p>
                  </div>
                </div>
              )}

              {request.status === "aprovado" && (
                <button
                  onClick={() => navigate("/carteirinha")}
                  className="bg-munitext-municipal-green text-white font-bold py-3 px-6 rounded-xl hover:bg-[#245f2e] transition-colors flex items-center justify-center gap-2 mt-2"
                >
                  <CreditCard size={20} />
                  Ver Carteirinha Digital
                </button>
              )}

              {request.status === "pendente" && (
                <div className="flex items-center gap-3 bg-yellow-50 border border-yellow-200 rounded-xl p-4">
                  <Clock className="text-yellow-600" size={20} />
                  <p className="text-sm text-yellow-700 font-medium">
                    Sua solicitação está em análise. Aguarde o retorno da
                    prefeitura.
                  </p>
                </div>
              )}
            </div>
          ) : (
            <div className="flex flex-col items-center py-12 gap-4">
              <div className="bg-primary-50 rounded-full p-5">
                <FileText className="text-municipal-green" size={40} />
              </div>
              <p className="text-gray-500 text-center">
                Você ainda não fez nenhuma solicitação este ano.
              </p>
              <button
                onClick={() => navigate("/solicitar")}
                className="bg-munitext-municipal-green text-white font-bold py-3 px-6 rounded-xl hover:bg-[#245f2e] transition-colors flex items-center gap-2"
              >
                <PlusCircle size={20} />
                Solicitar Carteirinha
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
