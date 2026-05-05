export class Cliente {
  #id;
  #nome;
  #cpf;
  #dataCad;

  constructor(pNome, pCpf, pId) {
    this.nome = pNome;
    this.cpf = pCpf;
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

  get nome() {
    return this.#nome;
  }

  set nome(value) {
    this.#validarNome(value);
    this.#nome = value;
  }

  get cpf() {
    return this.#cpf;
  }

  set cpf(value) {
    this.#validarCpf(value);
    this.#cpf = value;
  }

  get dataCad() {
    return this.#dataCad;
  }

  set dataCad(value) {
    this.#dataCad = value;
  }

  #validarId(value) {
    if (value && value <= 0) {
      throw new Error("O valor do Id não corresponde ao esperado");
    }
  }

 #validarNome(value) {
  if (!value ||value.trim().length < 3 ||value.trim().length > 100 ||!isNaN(value)) {
    throw new Error("O campo nome deve ter entre 3 e 100 caracteres e não pode ser número");
  }
}

  #validarCpf(value) {
    if (!value) {
      throw new Error("CPF é obrigatório");
    }

    let cpf = value.replace(/\D/g, '');

    if (cpf.length !== 11) {
      throw new Error("CPF deve ter 11 dígitos");
    }

    // bloqueia repetidos
    if (/^(\d)\1+$/.test(cpf)) {
      throw new Error("CPF inválido");
    }

    // 1º dígito
    let soma = 0;
    for (let i = 0; i < 9; i++) {
      soma += cpf[i] * (10 - i);
    }

    let resto = soma % 11;
    let dig1 = resto < 2 ? 0 : 11 - resto;

    // 2º dígito
    soma = 0;
    for (let i = 0; i < 10; i++) {
      soma += cpf[i] * (11 - i);
    }

    resto = soma % 11;
    let dig2 = resto < 2 ? 0 : 11 - resto;

    if (dig1 != cpf[9] || dig2 != cpf[10]) {
      throw new Error("CPF inválido");
    }
  }

  static criar(dados) {
    return new Cliente(
      dados.nome,
      dados.cpf,
      null
    );
  }

  static editar(dados, id) {
    return new Cliente(
      dados.nome,
      dados.cpf,
      id
    );
  }
}