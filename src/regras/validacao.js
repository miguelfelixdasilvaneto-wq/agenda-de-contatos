// Etapa 4 (E16): conferir os dados do formulário antes de salvar.
//
// Aqui entra, com export default:
//   validarContato(dados)   a lista dos problemas; lista vazia quando está tudo certo
//
// O que ela recebe e devolve, com exemplos, está no enunciado do Projeto 2.

import { NOMES_DOS_GRUPOS } from './grupos.js';

export default function validarContato(dados) {
  const erros = [];

  if (!dados.nome || !dados.nome.trim()) {
    erros.push('O nome é obrigatório.');
  }

  if (!dados.telefone || !dados.telefone.trim()) {
    erros.push('O telefone é obrigatório.');
  }

  if (
    dados.email &&
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(dados.email.trim())
  ) {
    erros.push('O e-mail é inválido.');
  }

  if (!Object.keys(NOMES_DOS_GRUPOS).includes(dados.grupo)) {
    erros.push('Escolha um grupo válido.');
  }

  if (dados.aniversario) {
    const { dia, mes } = dados.aniversario;

    const dataValida =
      Number.isInteger(dia) &&
      Number.isInteger(mes) &&
      mes >= 1 &&
      mes <= 12 &&
      dia >= 1 &&
      dia <= new Date(2000, mes, 0).getDate();

    if (!dataValida) {
      erros.push('O aniversário é inválido.');
    }
  }

  return erros;
}
