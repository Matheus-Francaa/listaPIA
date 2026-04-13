export interface PiaModel {
    id: string;
    titulo: string;
    descricao: string;
    dataInicio: Date;
    dataFim: Date;
    risco: 'baixo' | 'medio' | 'alto';
    status: 'ativo' | 'inativo' | 'concluido';
}

export interface PiaRegistro {
    idOnac: string;
    nome: string;
    dataRelato: string;
    risco: 'ALTO' | 'MEDIO' | 'BAIXO';
    status: 'EM_ANALISE' | 'PENDENTE' | 'CONCLUIDO';
}
