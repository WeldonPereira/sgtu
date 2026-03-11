import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getMyRequest } from "../../services/requestService";
import { QRCodeSVG } from "qrcode.react";
import { Loader2, ArrowLeft, GraduationCap, Bus } from "lucide-react";

interface Request {
  _id: string;
  name: string;
  university: string;
  shift: string;
  status: "pendente" | "aprovado" | "recusado";
  year: number;
  photo: string;
}

export function DigitalCard() {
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

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="animate-spin text-municipal-green" size={40} />
      </div>
    );
  }

  if (!request || request.status !== "aprovado") {
    return (
      <div className="min-h-screen bg-[#f8fafc] flex flex-col items-center justify-center gap-4 px-4">
        <p className="text-gray-500 text-lg text-center">
          Você ainda não possui uma carteirinha aprovada.
        </p>
        <button
          onClick={() => navigate("/dashboard")}
          className="bg-munitext-municipal-green text-white font-bold px-6 py-3 rounded-xl hover:bg-[#245f2e] transition-colors"
        >
          Voltar ao Dashboard
        </button>
      </div>
    );
  }

  const cardId = request._id.slice(-8).toUpperCase();
  const qrValue = `SGTU|${request._id}|${request.name}|${request.year}`;

  return (
    <div className="min-h-screen bg-[#f8fafc] px-4 py-10">
      <div className="max-w-lg mx-auto">
        <button
          onClick={() => navigate("/dashboard")}
          className="flex items-center gap-2 text-municipal-green font-medium mb-6 hover:underline"
        >
          <ArrowLeft size={18} />
          Voltar ao Dashboard
        </button>

        <h1 className="text-2xl font-bold text-gray-800 mb-2">
          Carteirinha Digital
        </h1>
        <p className="text-gray-500 mb-8">
          Apresente esta carteirinha no transporte universitário.
        </p>

        <div className="rounded-3xl overflow-hidden shadow-2xl">
          <div className="bg-lienar-to-br from-munitext-municipal-green to-[#1a4d23] p-6 text-white">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <div className="bg-white rounded-full p-1.5">
                  <GraduationCap className="text-municipal-green" size={20} />
                </div>
                <div>
                  <p className="font-bold text-sm tracking-wider">SGTU</p>
                  <p className="text-municipal-yellow text-xs">
                    Transporte Universitário
                  </p>
                </div>
              </div>
              <div className="bg-munitext-municipal-yellow rounded-lg px-3 py-1">
                <p className="text-municipal-green font-bold text-sm">
                  {request.year}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-5 mb-6">
              <div className="w-20 h-20 rounded-2xl overflow-hidden border-2 border-munitext-municipal-yellow shrink-0 bg-white">
                {request.photo ? (
                  <img
                    src={`http://localhost:3000/uploads/${request.photo}`}
                    alt="Foto"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gray-100">
                    <GraduationCap className="text-gray-400" size={32} />
                  </div>
                )}
              </div>
              <div>
                <p className="text-municipal-yellow text-xs font-medium mb-1">
                  ESTUDANTE
                </p>
                <p className="font-bold text-xl leading-tight">
                  {request.name}
                </p>
                <p className="text-green-200 text-sm mt-1">
                  {request.university}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 bg-white/10 rounded-2xl p-3">
              <Bus className="text-municipal-yellow" size={20} />
              <div>
                <p className="text-xs text-green-200">Turno</p>
                <p className="font-semibold text-sm">
                  {shiftLabel[request.shift] || request.shift}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 flex flex-col items-center gap-4">
            <div className="border-2 border-munitext-municipal-green rounded-2xl p-3">
              <QRCodeSVG
                value={qrValue}
                size={140}
                fgColor="#2d7a3a"
                level="H"
              />
            </div>
            <div className="text-center">
              <p className="text-xs text-gray-400 font-medium">
                ID DA CARTEIRINHA
              </p>
              <p className="font-bold text-gray-700 tracking-widest text-lg">
                #{cardId}
              </p>
            </div>
            <div className="w-full bg-primary-50 rounded-xl px-4 py-3 flex items-center justify-center gap-2">
              <div className="w-2 h-2 rounded-full bg-munitext-municipal-green animate-pulse" />
              <p className="text-municipal-green font-semibold text-sm">
                Carteirinha Válida — {request.year}
              </p>
            </div>
          </div>

          <div className="bg-munitext-municipal-yellow py-2 px-6 flex items-center justify-between">
            <p className="text-municipal-green text-xs font-bold">
              Prefeitura Municipal
            </p>
            <p className="text-municipal-green text-xs font-bold">SGTU</p>
          </div>
        </div>
      </div>
    </div>
  );
}
