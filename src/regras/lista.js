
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

export function agruparPorLetra(contatos) {
  return contatos.reduce((grupos, contato) => {
    const letra = contato.nome[0].toUpperCase();

    if (!grupos[letra]) {
      grupos[letra] = [];
    }

    grupos[letra].push(contato);

    return grupos;
  }, {});
}

export function aniversariantesDoMes(contatos, mes) {
  return contatos
    .filter(contato =>
      contato.aniversario &&
      contato.aniversario.mes === mes
    )
    .sort((a, b) =>
      a.aniversario.dia - b.aniversario.dia
    );
}
