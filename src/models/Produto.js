export class Produto {
  #id;
  #idCategoria;
  #nome;
  #valor;
  #caminhoImagem;
  #dataCad;

  constructor(pIdCategoria, pNome, pValor, pCaminhoImagem, pId) {
    this.idCategoria = pIdCategoria;
    this.nome = pNome;
    this.valor = pValor;
    this.caminhoImagem = pCaminhoImagem;
    this.id = pId;
    this.dataCad = new Date();
  }

  get id() {
    return this.#id;
  }

  set id(value) {
    this.#validarId(value);
    this.#id = value;
  }

  get idCategoria() {
    return this.#idCategoria;
  }

  set idCategoria(value) {
    this.#validarIdCategoria(value);
    this.#idCategoria = value;
  }

  get nome() {
    return this.#nome;
  }

  set nome(value) {
    this.#validarNome(value);
    this.#nome = value;
  }

  get valor() {
    return this.#valor;
  }

  set valor(value) {
    this.#validarValor(value);
    this.#valor = value;
  }

  get caminhoImagem() {
    return this.#caminhoImagem;
  }

  set caminhoImagem(value) {
    this.#validarPathImagem(value);
    this.#caminhoImagem = value;
  }

  get dataCad() {
    return this.#dataCad;
  }

  set dataCad(value) {
    this.#dataCad = value;
  }



  #validarId(value) {
    if (value && value <= 0) {
      throw new Error("O valor do Id não corresponde ao numero necessario");
    }
  }

  #validarIdCategoria(value) {
    if (!value || isNaN(value) || value <= 0) {
      throw new Error("idCategoria inválido");
    }
  }

  #validarNome(value) {
    if (!value || value.trim().length < 3 || value.trim().length > 100) {
      throw new Error("O campo nome é obrigatório e deve ter entre 3 e 100 caracteres");
    }
  }

  #validarValor(value) {
    if (value == null || isNaN(value) || value <= 0) {
      throw new Error("O valor deve ser um número maior que zero");
    }
  }

  #validarPathImagem(value) {
    // permite não enviar imagem (IMPORTANTE para PUT)
    if (!value) return;

    if (typeof value !== "string") {
      throw new Error("Caminho da imagem inválido");
    }

    const extensoes = [".jpg", ".jpeg", ".png"];

    const valido = extensoes.some(ext =>
      value.toLowerCase().endsWith(ext)
    );

    if (!valido) {
      throw new Error("A imagem deve ser JPG, JPEG ou PNG");
    }
  }

  // =========================
  // FACTORY METHODS
  // =========================

  static criar(dados) {
    return new Produto(
      dados.idCategoria,
      dados.nome,
      dados.valor,
      dados.caminhoImagem,
      null
    );
  }

  static editar(dados, id) {
    return new Produto(
      dados.idCategoria,
      dados.nome,
      dados.valor,
      dados.caminhoImagem,
      id
    );
  }
}