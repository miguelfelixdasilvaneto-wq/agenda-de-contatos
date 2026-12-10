
// Etapas 2 e 3 (E14 e E15): perguntas para a lista de contatos.

export function nomesDosContatos(contatos) {
  return contatos.map(contato => contato.nome);
}

export function buscarPorId(contatos, id) {
  return contatos.find(contato => contato.id === id);
}

export function buscarContatos(contatos, termo) {
  const busca = termo.trim().toLowerCase();

  if (busca === '') {
    return [...contatos];
  }

  return contatos.filter(contato =>
    contato.nome.toLowerCase().includes(busca) ||
    contato.telefone.includes(termo.trim())
  );
}

export function ordenarPorNome(contatos) {
  return [...contatos].sort((a, b) =>
    a.nome.localeCompare(b.nome, 'pt-BR')
  );
}

// Etapa 3 (E15), ainda não implementada:
// agruparPorLetra(contatos)
// aniversariantesDoMes(contatos, mes)
