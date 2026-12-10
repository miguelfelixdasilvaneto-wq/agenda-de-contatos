
const NOMES_DOS_GRUPOS = {
  familia: 'Família',
  amigos: 'Amigos',
  trabalho: 'Trabalho'
};

export function criarContato(id, dados) {
  return {
    id,
    nome: dados.nome.trim(),
    telefone: dados.telefone.trim(),
    email: dados.email.trim(),
    grupo: dados.grupo,
    aniversario: dados.aniversario,
    favorito: false
  };
}

export function descreverContato(contato) {
  return `${contato.nome}, ${contato.telefone}, ${NOMES_DOS_GRUPOS[contato.grupo]}`;
}

export function formatarAniversario(contato) {
  if (!contato.aniversario) {
    return 'sem data';
  }

  const dia = String(contato.aniversario.dia).padStart(2, '0');
  const mes = String(contato.aniversario.mes).padStart(2, '0');

  return `${dia}/${mes}`;
}
