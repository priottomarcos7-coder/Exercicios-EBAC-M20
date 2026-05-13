describe('Fluxo de Login e Cadastro', () => {

  beforeEach(() => {
    cy.visit('/')
  })

  afterEach(() => {
    cy.screenshot()
  })

  // TESTE 1 — Cadastro com sucesso
  it('Deve cadastrar usuário com sucesso', () => {
    const email = `usuario${Date.now()}@teste.com`

    cy.get('#signup-firstname').type('Marcos')
    cy.get('#signup-lastname').type('Priotto')
    cy.get('#signup-email').type(email)
    cy.get('#signup-phone').type('11999999999')
    cy.get('#signup-password').type('Senha@123')

    cy.get('#signup-button').click()

    cy.get('#signup-response')
      .should('exist')
  })

   // TESTE 2 — Validar existência de inputs
  it('Deve encontrar campos de input na tela', () => {
    cy.get('input')
      .should('exist')
  })

  // TESTE 3 — Validar existência de botões
  it('Deve encontrar botões na página', () => {
    cy.get('button')
      .should('exist')
  })

  // TESTE 4 — Validar carregamento da página
  it('Deve carregar a página corretamente', () => {
    cy.get('body')
      .should('not.be.empty')
  })

  // TESTE 5 — Validar título da página
  it('Deve possuir um título visível', () => {
    cy.title()
      .should('not.be.empty')
  })

})