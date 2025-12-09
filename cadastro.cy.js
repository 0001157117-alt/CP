// cypress/e2e/cadastro.cy.js

// Definindo seletores de forma concisa para facilitar a manutenção
const SELECTORS = {
  nome: '#nome',
  email: '#email',
  senha: '#senha',
  btnEnviar: 'button[type="submit"]',
  btnLimpar: '#btn-limpar', // Assumindo que o botão limpar tem este ID
  listaCadastros: '#lista-cadastros', // Assumindo que a lista tem este ID
  mensagemErro: '.erro-mensagem', // Assumindo uma classe para mensagens de erro
};

// Dados de teste
const USUARIO_VALIDO = {
  nome: 'Giordano Einstein',
  email: 'teste@exemplo.com',
  senha: 'senha123',
};

describe('Atividade: Testando um Formulário Web', () => {
  beforeEach(() => {
    // Acessa a página antes de cada teste.
    // O endereço deve ser o mesmo configurado no cypress.config.js
    cy.visit('/'); 
  });

  // --- Teste 1: Verificar Carregamento Inicial ---
  it('1. Verificar Carregamento Inicial: A página carrega e os elementos principais estão visíveis', () => {
    cy.log('Verificando o título da página');
    cy.title().should('include', 'Página de Cadastro'); // Altere 'Página de Cadastro' pelo título real

    cy.log('Verificando se os campos do formulário estão visíveis');
    cy.get(SELECTORS.nome).should('be.visible').and('have.attr', 'placeholder', 'Nome');
    cy.get(SELECTORS.email).should('be.visible').and('have.attr', 'placeholder', 'Email');
    cy.get(SELECTORS.senha).should('be.visible').and('have.attr', 'placeholder', 'Senha');
    cy.get(SELECTORS.btnEnviar).should('be.visible').and('contain', 'Enviar');
    cy.get(SELECTORS.listaCadastros).should('be.visible');
  });

  // --- Teste 2: Validação de campos obrigatórios ---
  it('2. Validação de campos obrigatórios: Exibe mensagem de erro ao enviar formulário vazio', () => {
    // Limpar a lista, caso haja dados de um teste anterior (boa prática)
    cy.get(SELECTORS.btnLimpar).click();

    cy.log('Tentando enviar o formulário sem preencher os campos');
    cy.get(SELECTORS.btnEnviar).click();

    // Este teste dependerá da implementação da validação do seu HTML/JS.
    // Se você estiver usando validação nativa do HTML5, o Cypress não pode "ver" a mensagem pop-up.
    // Usaremos uma abordagem que verifica se a submissão foi bloqueada e se existe uma mensagem de erro na tela.

    // Opção A: Assumindo que o Cypress NÃO avançou para outra página e que existe uma mensagem de erro:
    cy.get('body').should('contain', 'Obrigatório'); // Verifica se alguma mensagem de erro é exibida
    
    // Opção B (Melhor se houver uma mensagem específica):
    // cy.get(SELECTORS.mensagemErro).first().should('be.visible').and('contain', 'O campo Nome é obrigatório');
  });

  // --- Teste 3: Cadastro Bem-Sucedido ---
  it('3. Cadastro Bem-Sucedido: O novo cadastro aparece na lista dinâmica', () => {
    // 1. Limpar a lista antes do teste
    cy.get(SELECTORS.btnLimpar).click();
    cy.get(SELECTORS.listaCadastros).children().should('have.length', 0);

    // 2. Preencher o formulário
    cy.get(SELECTORS.nome).type(USUARIO_VALIDO.nome);
    cy.get(SELECTORS.email).type(USUARIO_VALIDO.email);
    cy.get(SELECTORS.senha).type(USUARIO_VALIDO.senha);

    // 3. Enviar
    cy.get(SELECTORS.btnEnviar).click();

    // 4. Verificação: O novo item deve aparecer na lista
    cy.log('Verificando se o cadastro apareceu na lista');
    cy.get(SELECTORS.listaCadastros)
      .children()
      .should('have.length', 1) // Deve ter um item na lista
      .first()
      .should('contain', USUARIO_VALIDO.nome)
      .and('contain', USUARIO_VALIDO.email);

    // Bônus: A lista não deve exibir a senha
    cy.get(SELECTORS.listaCadastros).first().should('not.contain', USUARIO_VALIDO.senha);
  });

  // --- Teste 4: Evitar cadastros duplicados ---
  it('4. Evitar cadastros duplicados: A lista não aceita a submissão de um usuário já existente', () => {
    // 1. Limpar a lista e garantir que ela esteja vazia
    cy.get(SELECTORS.btnLimpar).click();

    // 2. Primeiro Cadastro (o que deve ser aceito)
    cy.get(SELECTORS.nome).type(USUARIO_VALIDO.nome);
    cy.get(SELECTORS.email).type(USUARIO_VALIDO.email);
    cy.get(SELECTORS.senha).type(USUARIO_VALIDO.senha);
    cy.get(SELECTORS.btnEnviar).click();
    cy.get(SELECTORS.listaCadastros).children().should('have.length', 1);

    // 3. Segunda tentativa de Cadastro (o duplicado)
    cy.get(SELECTORS.nome).clear().type(USUARIO_VALIDO.nome); // Preenche novamente
    cy.get(SELECTORS.email).clear().type(USUARIO_VALIDO.email);
    cy.get(SELECTORS.senha).clear().type(USUARIO_VALIDO.senha);
    cy.get(SELECTORS.btnEnviar).click();

    // 4. Verificação: A lista DEVE continuar com apenas 1 item
    cy.log('Verificando se o cadastro duplicado foi evitado');
    cy.get(SELECTORS.listaCadastros).children().should('have.length', 1);

    // Opcional: Verificar se alguma mensagem de erro sobre duplicidade apareceu
    // cy.get('body').should('contain', 'Cadastro já existe'); 
  });

  // --- Teste 5: Limpar a lista de cadastros ---
  it('5. Limpar a lista de cadastros: O botão "Limpar" esvazia a lista', () => {
    // 1. Garantir que haja pelo menos 1 item na lista para poder limpar
    cy.get(SELECTORS.nome).type('Teste Limpeza');
    cy.get(SELECTORS.email).type('limpeza@teste.com');
    cy.get(SELECTORS.senha).type('clean123');
    cy.get(SELECTORS.btnEnviar).click();
    cy.get(SELECTORS.listaCadastros).children().should('have.length.greaterThan', 0);

    // 2. Clicar no botão Limpar
    cy.log('Clicando no botão Limpar');
    cy.get(SELECTORS.btnLimpar).click();

    // 3. Verificação: A lista deve estar vazia (0 elementos filhos)
    cy.log('Verificando se a lista está vazia');
    cy.get(SELECTORS.listaCadastros).children().should('have.length', 0);
  });
});