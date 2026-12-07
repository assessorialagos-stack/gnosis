import { EM_PREVIA } from "@/lib/config";

/** Faixa de aviso exibida enquanto o formulário não estiver ligado a um endpoint. */
export default function Previa({ children }: { children: React.ReactNode }) {
  return (
    <p className="previa" id="previa" hidden={!EM_PREVIA}>
      {children}
    </p>
  );
}
