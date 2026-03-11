import { useEffect, useState } from "react";
import {
  getAllRequests,
  getDashboardStats,
  approveRequest,
  rejectRequest,
} from "../../services/adminService";
import { StatusBadge } from "../../components/layout/StatusBadge";
import { toast } from "react-toastify";
import {
  FileText,
  CheckCircle,
  XCircle,
  Clock,
  Loader2,
  Eye,
  X,
  ExternalLink,
} from "lucide-react";

interface Request {
  _id: string;
  name: string;
  rg: string;
  university: string;
  shift: string;
  city: string;
  neighborhood: string;
  status: "pendente" | "aprovado" | "recusado";
  rejectionReason?: string;
  year: number;
  createdAt: string;
  enrollmentProof: string;
  identityDocument: string;
  voterTitle: string;
  photo: string;
  userId: {
    name: string;
    email: string;
  };
}

interface Stats {
  total: number;
  pendente: number;
  aprovado: number;
  recusado: number;
}

export function Admin() {
  const [requests, setRequests] = useState<Request[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Request | null>(null);
  const [rejectReason, setRejectReason] = useState("");
  const [rejectMode, setRejectMode] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);
  const [filter, setFilter] = useState<
    "all" | "pendente" | "aprovado" | "recusado"
  >("all");

  const shiftLabel: Record<string, string> = {
    manha: "Manhã",
    noite: "Noite",
    fim_semana: "Fim de Semana",
  };

  async function loadData() {
    try {
      const [reqs, st] = await Promise.all([
        getAllRequests(),
        getDashboardStats(),
      ]);
      setRequests(reqs);
      setStats(st);
    } catch {
      toast.error("Erro ao carregar dados");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  async function handleApprove(id: string) {
    setActionLoading(true);
    try {
      await approveRequest(id);
      toast.success("Solicitação aprovada!");
      setSelected(null);
      loadData();
    } catch {
      toast.error("Erro ao aprovar solicitação");
    } finally {
      setActionLoading(false);
    }
  }

  async function handleReject(id: string) {
    if (!rejectReason.trim()) {
      toast.error("Informe o motivo da recusa");
      return;
    }
    setActionLoading(true);
    try {
      await rejectRequest(id, rejectReason);
      toast.success("Solicitação recusada");
      setSelected(null);
      setRejectMode(false);
      setRejectReason("");
      loadData();
    } catch {
      toast.error("Erro ao recusar solicitação");
    } finally {
      setActionLoading(false);
    }
  }

  const filtered =
    filter === "all" ? requests : requests.filter((r) => r.status === filter);

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-800">
            Painel Administrativo
          </h1>
          <p className="text-gray-500 mt-1">
            Gerencie todas as solicitações de carteirinha
          </p>
        </div>

        {stats && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-center gap-4">
              <div className="bg-blue-50 rounded-full p-3">
                <FileText className="text-blue-500" size={22} />
              </div>
              <div>
                <p className="text-xs text-gray-500">Total</p>
                <p className="text-2xl font-bold text-gray-800">
                  {stats.total}
                </p>
              </div>
            </div>
            <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-center gap-4">
              <div className="bg-yellow-50 rounded-full p-3">
                <Clock className="text-yellow-500" size={22} />
              </div>
              <div>
                <p className="text-xs text-gray-500">Pendentes</p>
                <p className="text-2xl font-bold text-yellow-600">
                  {stats.pendente}
                </p>
              </div>
            </div>
            <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-center gap-4">
              <div className="bg-green-50 rounded-full p-3">
                <CheckCircle className="text-green-500" size={22} />
              </div>
              <div>
                <p className="text-xs text-gray-500">Aprovadas</p>
                <p className="text-2xl font-bold text-green-600">
                  {stats.aprovado}
                </p>
              </div>
            </div>
            <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-center gap-4">
              <div className="bg-red-50 rounded-full p-3">
                <XCircle className="text-red-500" size={22} />
              </div>
              <div>
                <p className="text-xs text-gray-500">Recusadas</p>
                <p className="text-2xl font-bold text-red-600">
                  {stats.recusado}
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <div className="flex flex-wrap gap-2 mb-6">
            {(["all", "pendente", "aprovado", "recusado"] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-colors ${
                  filter === f
                    ? "bg-municipal-green text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {f === "all" ? "Todas" : f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="flex justify-center py-12">
              <Loader2
                className="animate-spin text-munibg-municipal-green"
                size={32}
              />
            </div>
          ) : filtered.length === 0 ? (
            <p className="text-center text-gray-400 py-12">
              Nenhuma solicitação encontrada.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-100">
                    <th className="text-left py-3 px-3 text-gray-500 font-medium">
                      Estudante
                    </th>
                    <th className="text-left py-3 px-3 text-gray-500 font-medium">
                      Faculdade
                    </th>
                    <th className="text-left py-3 px-3 text-gray-500 font-medium">
                      Turno
                    </th>
                    <th className="text-left py-3 px-3 text-gray-500 font-medium">
                      Data
                    </th>
                    <th className="text-left py-3 px-3 text-gray-500 font-medium">
                      Status
                    </th>
                    <th className="text-left py-3 px-3 text-gray-500 font-medium">
                      Ação
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((req) => (
                    <tr
                      key={req._id}
                      className="border-b border-gray-50 hover:bg-[#f8fafc] transition-colors"
                    >
                      <td className="py-3 px-3">
                        <p className="font-semibold text-gray-800">
                          {req.name}
                        </p>
                        <p className="text-xs text-gray-400">
                          {req.userId?.email}
                        </p>
                      </td>
                      <td className="py-3 px-3 text-gray-600">
                        {req.university}
                      </td>
                      <td className="py-3 px-3 text-gray-600">
                        {shiftLabel[req.shift]}
                      </td>
                      <td className="py-3 px-3 text-gray-600">
                        {new Date(req.createdAt).toLocaleDateString("pt-BR")}
                      </td>
                      <td className="py-3 px-3">
                        <StatusBadge status={req.status} />
                      </td>
                      <td className="py-3 px-3">
                        <button
                          onClick={() => {
                            setSelected(req);
                            setRejectMode(false);
                            setRejectReason("");
                          }}
                          className="flex items-center gap-1 bg-[#f0fdf4] text-munibg-municipal-green font-semibold px-3 py-1.5 rounded-lg hover:bg-green-100 transition-colors text-xs"
                        >
                          <Eye size={14} />
                          Ver
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {selected && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center px-4 py-6 overflow-y-auto">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl p-6 relative my-auto">
            <button
              onClick={() => {
                setSelected(null);
                setRejectMode(false);
                setRejectReason("");
              }}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              <X size={22} />
            </button>

            <h2 className="text-xl font-bold text-gray-800 mb-1">
              Detalhes da Solicitação
            </h2>
            <p className="text-gray-500 text-sm mb-6">
              Analise os dados e documentos antes de decidir
            </p>

            <div className="flex items-center gap-4 mb-6 p-4 bg-[#f8fafc] rounded-xl">
              <div className="w-16 h-16 rounded-xl overflow-hidden border-2 border-munibg-municipal-green flex-shrink-0">
                {selected.photo ? (
                  <img
                    src={`http://localhost:3000/uploads/${selected.photo}`}
                    alt="Foto"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gray-100 flex items-center justify-center">
                    <FileText className="text-gray-300" size={24} />
                  </div>
                )}
              </div>
              <div>
                <p className="font-bold text-gray-800 text-lg">
                  {selected.name}
                </p>
                <p className="text-gray-500 text-sm">
                  {selected.userId?.email}
                </p>
                <div className="mt-1">
                  <StatusBadge status={selected.status} />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-6">
              {[
                { label: "RG", value: selected.rg },
                { label: "Faculdade", value: selected.university },
                { label: "Turno", value: shiftLabel[selected.shift] },
                { label: "Cidade", value: selected.city },
                { label: "Bairro", value: selected.neighborhood },
                { label: "Ano", value: selected.year },
              ].map((item) => (
                <div key={item.label} className="bg-[#f8fafc] rounded-lg p-3">
                  <p className="text-xs text-gray-400">{item.label}</p>
                  <p className="font-semibold text-gray-700">{item.value}</p>
                </div>
              ))}
            </div>

            <div className="mb-6">
              <p className="text-sm font-semibold text-gray-700 mb-3">
                Documentos Enviados
              </p>
              <div className="grid grid-cols-2 gap-2">
                {[
                  {
                    label: "Comprovante de Matrícula",
                    file: selected.enrollmentProof,
                  },
                  {
                    label: "Documento de Identidade",
                    file: selected.identityDocument,
                  },
                  { label: "Título de Eleitor", file: selected.voterTitle },
                  { label: "Foto 3x4", file: selected.photo },
                ].map((doc) => (
                  <a
                    key={doc.label}
                    href={`http://localhost:3000/uploads/${doc.file}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 bg-[#f0fdf4] border border-green-200 text-munibg-municipal-green rounded-lg px-3 py-2 text-xs font-semibold hover:bg-green-100 transition-colors"
                  >
                    <ExternalLink size={13} />
                    {doc.label}
                  </a>
                ))}
              </div>
            </div>

            {selected.status === "pendente" && (
              <div className="flex flex-col gap-3">
                {!rejectMode ? (
                  <div className="flex gap-3">
                    <button
                      disabled={actionLoading}
                      onClick={() => handleApprove(selected._id)}
                      className="flex-1 bg-municipal-green text-white font-bold py-3 rounded-xl hover:bg-[#245f2e] transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
                    >
                      {actionLoading ? (
                        <Loader2 className="animate-spin" size={18} />
                      ) : (
                        <CheckCircle size={18} />
                      )}
                      Aprovar
                    </button>
                    <button
                      onClick={() => setRejectMode(true)}
                      className="flex-1 bg-red-500 text-white font-bold py-3 rounded-xl hover:bg-red-600 transition-colors flex items-center justify-center gap-2"
                    >
                      <XCircle size={18} />
                      Recusar
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col gap-3">
                    <textarea
                      value={rejectReason}
                      onChange={(e) => setRejectReason(e.target.value)}
                      placeholder="Informe o motivo da recusa..."
                      rows={3}
                      className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-red-400 resize-none"
                    />
                    <div className="flex gap-3">
                      <button
                        onClick={() => setRejectMode(false)}
                        className="flex-1 bg-gray-100 text-gray-600 font-bold py-3 rounded-xl hover:bg-gray-200 transition-colors"
                      >
                        Cancelar
                      </button>
                      <button
                        disabled={actionLoading}
                        onClick={() => handleReject(selected._id)}
                        className="flex-1 bg-red-500 text-white font-bold py-3 rounded-xl hover:bg-red-600 transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
                      >
                        {actionLoading ? (
                          <Loader2 className="animate-spin" size={18} />
                        ) : (
                          <XCircle size={18} />
                        )}
                        Confirmar Recusa
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {selected.status === "recusado" && selected.rejectionReason && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                <p className="text-sm font-semibold text-red-700">
                  Motivo da Recusa
                </p>
                <p className="text-sm text-red-600 mt-1">
                  {selected.rejectionReason}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
