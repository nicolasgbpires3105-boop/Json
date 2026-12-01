const CHAVE_ALUNO = "recuperacao_aluno_json";

export function salvarJsonNoStorage(textoJson) {
  // 1. Converte texto JSON -> Objeto JS
  const objetoJs = JSON.parse(textoJson);

  // 2. Manipula o objeto no JavaScript
  if (!Array.isArray(objetoJs.notas)) {
    objetoJs.notas = [];
  }
  objetoJs.notas.push(10);

  // 3. Converte Objeto JS -> Texto JSON para armazenar no localStorage
  const jsonAtualizado = JSON.stringify(objetoJs, null, 2);
  localStorage.setItem(CHAVE_ALUNO, jsonAtualizado);

  return { objetoJs, jsonAtualizado };
}

export function lerJsonDoStorage() {
  const salvo = localStorage.getItem(CHAVE_ALUNO);
  if (!salvo) return null;
  return JSON.parse(salvo);
}

export function limparStorage() {
  localStorage.removeItem(CHAVE_ALUNO);
}