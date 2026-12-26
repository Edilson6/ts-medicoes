// ---------- Tipos ----------

// União de textos: só estes três valores são aceites.
type NivelRadiacao = "Normal" | "Elevado" | "Perigo";

interface Medicao {
  local: string;
  doseUsvH: number;
  data: string;
}

type Resultado =
  | { ok: true; medicao: Medicao }
  | { ok: false; erro: string };

// ---------- Funções ----------

// Limites da dose do contador Geiger
const classificar = (dose: number): NivelRadiacao => {
  if (dose <= 0.5) return "Normal";
  if (dose <= 1.0) return "Elevado";
  return "Perigo";
};

const criarMedicao = (local: string, doseTexto: string, data: string): Resultado => {
  if (local.trim() === "") {
    return { ok: false, erro: "O local é obrigatório." };
  }

  const dose = Number(doseTexto.replace(",", "."));
  if (doseTexto.trim() === "" || Number.isNaN(dose)) {
    return { ok: false, erro: `A dose "${doseTexto}" não é um número.` };
  }
  if (dose < 0) {
    return { ok: false, erro: "A dose não pode ser negativa." };
  }

  return { ok: true, medicao: { local: local.trim(), doseUsvH: dose, data } };
}

const media = (medicoes: Medicao[]): number => {
  if (medicoes.length === 0) return 0;
  const soma = medicoes.reduce((total, m) => total + m.doseUsvH, 0);
  return soma / medicoes.length;
}

// Função genérica: funciona para qualquer tipo T.
function filtrar<T>(itens: T[], condicao: (item: T) => boolean): T[] {
  return itens.filter(condicao);
}

const maisAlta = (medicoes: Medicao[]): Medicao | undefined => {
  if (medicoes.length === 0) return undefined;
  return medicoes.reduce((maior, m) => (m.doseUsvH > maior.doseUsvH ? m : maior));
}

// ---------- Programa principal ----------

const resultados: Resultado[] = [
  criarMedicao("Mercado Central", "0,12", "2026-12-20"),
  criarMedicao("Escola", "0,45", "2026-12-21"),
  criarMedicao("", "0,30", "2026-12-21"),
  criarMedicao("Hospital Central de Maputo", "1,30", "2026-12-22"),
  criarMedicao("Xipamanine", "abc", "2026-12-22"),
];

const medicoes: Medicao[] = [];
for (const r of resultados) {
  if (r.ok) {
    medicoes.push(r.medicao);
  } else {
    console.log(`Erro: ${r.erro}`);
  }
}

console.log(`\nMedições válidas: ${medicoes.length}`);
for (const m of medicoes) {
  console.log(`${m.local}: ${m.doseUsvH} µSv/h (${classificar(m.doseUsvH)})`);
}

console.log(`Média: ${media(medicoes).toFixed(2)} µSv/h`);

const acimaDoNormal = filtrar(medicoes, (m) => classificar(m.doseUsvH) !== "Normal");
console.log(`Acima do normal: ${acimaDoNormal.map((m) => m.local).join(", ") || "nenhuma"}`);

const maior = maisAlta(medicoes);
if (maior) {
  console.log(`Dose mais alta: ${maior.local} (${maior.doseUsvH} µSv/h)`);
}
