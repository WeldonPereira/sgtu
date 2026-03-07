interface Props {
  status: "pendente" | "aprovado" | "recusado";
}

export function StatusBadge({ status }: Props) {
  const styles = {
    pendente: "bg-yellow-100 text-yellow-700 border border-yellow-300",
    aprovado: "bg-green-100 text-green-700 border border-green-300",
    recusado: "bg-red-100 text-red-700 border border-red-300",
  };

  const labels = {
    pendente: "🟡 Pendente",
    aprovado: "🟢 Aprovado",
    recusado: "🔴 Recusado",
  };

  return (
    <span
      className={`px-3 py-1 rounded-full text-sm font-semibold ${styles[status]}`}
    >
      {labels[status]}
    </span>
  );
}
