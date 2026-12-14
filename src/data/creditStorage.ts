export interface CreditEvaluation {
  id?: string;
  name: string;
  email: string;
  renda: number;
  idade: number;
  tempoEmprego: number;
  restricao: number; // 0 = Nao, 1 = Sim
  comprometimento: number; // 0 a 100%
  historico: number; // 0 = Ruim, 1 = Regular, 2 = Excelente
  score?: number;
  status?: 'APROVADO' | 'RECUSADO';
  probabilidade?: number;
  dataConsulta?: string;
}

const STORAGE_KEY = 'credit_evaluations';

export function evaluateCredit(data: {
  name: string;
  email: string;
  renda: number;
  idade: number;
  tempoEmprego: number;
  restricao: number;
  comprometimento: number;
  historico: number;
}): { score: number; status: 'APROVADO' | 'RECUSADO'; probabilidade: number } {
  const z = 
    (0.00035 * data.renda) +
    (0.035 * data.idade) +
    (0.20 * data.tempoEmprego) -
    (3.0 * data.restricao) -
    (0.04 * data.comprometimento) +
    (1.25 * data.historico) -
    1.2;

  const prob = 1 / (1 + Math.exp(-z));
  const probabilidade = Math.round(prob * 100);
  const score = Math.round(prob * 1000);
  const status = score >= 600 ? 'APROVADO' : 'RECUSADO';

  return { score, status, probabilidade };
}

export function getCreditEvaluations(): CreditEvaluation[] {
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) return [];
  try {
    return JSON.parse(data) as CreditEvaluation[];
  } catch {
    return [];
  }
}

export function saveCreditEvaluation(evalData: Omit<CreditEvaluation, 'score' | 'status' | 'probabilidade' | 'dataConsulta'>): CreditEvaluation {
  const result = evaluateCredit(evalData);
  const newEval: CreditEvaluation = {
    ...evalData,
    ...result,
    id: Date.now().toString(),
    dataConsulta: new Date().toLocaleDateString('pt-BR') + ' ' + new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
  };

  const currentList = getCreditEvaluations();
  const updatedList = [newEval, ...currentList];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedList));
  return newEval;
}

export function updateCreditEvaluation(index: number, evalData: Omit<CreditEvaluation, 'score' | 'status' | 'probabilidade' | 'dataConsulta'>): CreditEvaluation {
  const result = evaluateCredit(evalData);
  const currentList = getCreditEvaluations();
  if (index >= 0 && index < currentList.length) {
    const existing = currentList[index];
    const updatedEval: CreditEvaluation = {
      ...existing,
      ...evalData,
      ...result,
      dataConsulta: new Date().toLocaleDateString('pt-BR') + ' ' + new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }) + ' (Editado)'
    };
    currentList[index] = updatedEval;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(currentList));
    return updatedEval;
  }
  throw new Error('Índice inválido');
}

export function removeCreditEvaluation(index: number): void {
  const currentList = getCreditEvaluations();
  if (index >= 0 && index < currentList.length) {
    currentList.splice(index, 1);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(currentList));
  }
}
