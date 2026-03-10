import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { FileText, Loader2, Upload } from "lucide-react";
import { createRequest } from "../../services/requestService";
import { useRef, useState } from "react";

const schema = z.object({
  name: z.string().min(3, "Nome obrigatório"),
  rg: z.string().min(5, "RG obrigatório"),
  city: z.string().min(2, "Cidade obrigatória"),
  neighborhood: z.string().min(2, "Bairro obrigatório"),
  university: z.string().min(3, "Faculdade obrigatória"),
  shift: z.enum(["manha", "noite", "fim_semana"] as const, {
    errorMap: () => ({ message: "Selecione um turno" }),
  }),
});

type RequestForm = z.infer<typeof schema>;

interface FileInputProps {
  label: string;
  inputRef: React.RefObject<HTMLInputElement | null>;
  fileName: string;
  onChange: (name: string) => void;
}

function FileInput({ label, inputRef, fileName, onChange }: FileInputProps) {
  return (
    <div>
      <label className="text-sm font-medium text-gray-700">{label}</label>
      <div
        className="mt-1 border-2 border-dashed border-gray-300 rounded-lg px-4 py-3 flex items-center gap-3 cursor-pointer hover:border-munitext-municipal-green transition-colors"
        onClick={() => inputRef.current?.click()}
      >
        <Upload className="text-municipal-green shrink-0" size={20} />
        <span
          className={`text-sm truncate ${fileName ? "text-municipal-green font-medium" : "text-gray-400"}`}
        >
          {fileName || "Clique para selecionar o arquivo"}
        </span>
        <input
          ref={inputRef}
          type="file"
          accept=".pdf,.jpg,.jpeg,.png"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            onChange(file ? file.name : "");
          }}
        />
      </div>
    </div>
  );
}

export function RequestCard() {
  const navigate = useNavigate();

  const [fileNames, setFileNames] = useState({
    enrollment: "",
    identity: "",
    voter: "",
    photo: "",
  });

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RequestForm>({ resolver: zodResolver(schema) });

  const enrollmentRef = useRef<HTMLInputElement | null>(null);
  const identityRef = useRef<HTMLInputElement | null>(null);
  const voterRef = useRef<HTMLInputElement | null>(null);
  const photoRef = useRef<HTMLInputElement | null>(null);

  async function onSubmit(data: RequestForm) {
    try {
      if (
        !enrollmentRef.current?.files?.[0] ||
        !identityRef.current?.files?.[0] ||
        !voterRef.current?.files?.[0] ||
        !photoRef.current?.files?.[0]
      ) {
        toast.error("Envie todos os documentos obrigatórios");
        return;
      }

      const formData = new FormData();
      formData.append("name", data.name);
      formData.append("rg", data.rg);
      formData.append("city", data.city);
      formData.append("neighborhood", data.neighborhood);
      formData.append("university", data.university);
      formData.append("shift", data.shift);
      formData.append("enrollmentProof", enrollmentRef.current.files[0]);
      formData.append("identityDocument", identityRef.current.files[0]);
      formData.append("voterTitle", voterRef.current.files[0]);
      formData.append("photo", photoRef.current.files[0]);

      await createRequest(formData);
      toast.success("Solicitação enviada com sucesso!");
      navigate("/dashboard");
    } catch (error: any) {
      toast.error(
        error?.response?.data?.message || "Erro ao enviar solicitação",
      );
    }
  }

  return (
    <div className="min-h-screen bg-[#f8fafc] px-4 py-10">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-2xl shadow-md p-8">
          <div className="flex flex-col items-center mb-8">
            <div className="bg-primary-50 rounded-full p-3 mb-3">
              <FileText className="text-municipal-green" size={32} />
            </div>
            <h1 className="text-2xl font-bold text-gray-800">
              Solicitar Carteirinha
            </h1>
            <p className="text-gray-500 text-sm mt-1">
              Preencha todos os campos e envie os documentos
            </p>
          </div>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-5"
          >
            <div className="border-b pb-4">
              <h2 className="font-semibold text-gray-700 mb-4">
                Dados Pessoais
              </h2>
              <div className="flex flex-col gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-700">
                    Nome Completo
                  </label>
                  <input
                    {...register("name")}
                    placeholder="Seu nome completo"
                    className="mt-1 w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-munitext-municipal-green"
                  />
                  {errors.name && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.name.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700">
                    RG
                  </label>
                  <input
                    {...register("rg")}
                    placeholder="Seu número de RG"
                    className="mt-1 w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-munitext-municipal-green"
                  />
                  {errors.rg && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.rg.message}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700">
                      Cidade
                    </label>
                    <input
                      {...register("city")}
                      placeholder="Sua cidade"
                      className="mt-1 w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-munitext-municipal-green"
                    />
                    {errors.city && (
                      <p className="text-red-500 text-xs mt-1">
                        {errors.city.message}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700">
                      Bairro
                    </label>
                    <input
                      {...register("neighborhood")}
                      placeholder="Seu bairro"
                      className="mt-1 w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-munitext-municipal-green"
                    />
                    {errors.neighborhood && (
                      <p className="text-red-500 text-xs mt-1">
                        {errors.neighborhood.message}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="border-b pb-4">
              <h2 className="font-semibold text-gray-700 mb-4">
                Dados Acadêmicos
              </h2>
              <div className="flex flex-col gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-700">
                    Faculdade
                  </label>
                  <input
                    {...register("university")}
                    placeholder="Nome da sua faculdade"
                    className="mt-1 w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-munitext-municipal-green"
                  />
                  {errors.university && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.university.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700">
                    Turno
                  </label>
                  <select
                    {...register("shift")}
                    className="mt-1 w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-munitext-municipal-green bg-white"
                  >
                    <option value="">Selecione o turno</option>
                    <option value="manha">Manhã</option>
                    <option value="noite">Noite</option>
                    <option value="fim_semana">Fim de Semana</option>
                  </select>
                  {errors.shift && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.shift.message}
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div>
              <h2 className="font-semibold text-gray-700 mb-4">
                Documentos Obrigatórios
              </h2>
              <div className="flex flex-col gap-4">
                <FileInput
                  label="Comprovante de Matrícula (PDF/Imagem)"
                  inputRef={enrollmentRef}
                  fileName={fileNames.enrollment}
                  onChange={(name) =>
                    setFileNames((prev) => ({ ...prev, enrollment: name }))
                  }
                />
                <FileInput
                  label="Documento de Identidade (PDF/Imagem)"
                  inputRef={identityRef}
                  fileName={fileNames.identity}
                  onChange={(name) =>
                    setFileNames((prev) => ({ ...prev, identity: name }))
                  }
                />
                <FileInput
                  label="Título de Eleitor (PDF/Imagem)"
                  inputRef={voterRef}
                  fileName={fileNames.voter}
                  onChange={(name) =>
                    setFileNames((prev) => ({ ...prev, voter: name }))
                  }
                />
                <FileInput
                  label="Foto 3x4 (JPG/PNG)"
                  inputRef={photoRef}
                  fileName={fileNames.photo}
                  onChange={(name) =>
                    setFileNames((prev) => ({ ...prev, photo: name }))
                  }
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-2 bg-munitext-municipal-green text-white font-bold py-3 rounded-xl hover:bg-[#245f2e] transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
            >
              {isSubmitting ? (
                <Loader2 className="animate-spin" size={20} />
              ) : (
                <FileText size={20} />
              )}
              {isSubmitting ? "Enviando..." : "Enviar Solicitação"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
