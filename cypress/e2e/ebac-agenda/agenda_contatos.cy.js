
/// <reference types="cypress" />
    describe('Testes da Agenda de Contatos - EBAC', () => {
    
    beforeEach(() => {
    cy.visit('https://ebac-agenda-contatos-tan.vercel.app/')
    })

    it('Deve incluir um novo contato', () => {
    cy.get('input[placeholder="Nome"]').type('Maria Teste')
    cy.get('input[placeholder="E-mail"]').type('maria@teste.com')
    cy.get('input[placeholder="Telefone"]').type('11999999999')
    cy.contains('button', 'Adicionar').click()

    cy.contains('Maria Teste').should('exist')
    cy.contains('maria@teste.com').should('exist')
    })

    it('Deve editar um contato existente', () => {
    cy.intercept('PUT', '**/contatos*').as('updateContato') 
    cy.contains('Maria Teste')
    .parents('.contato')
    .find('button.edit').click()

    cy.get('input[placeholder="Nome"]').clear().type('Maria Atualizada')
    cy.contains('button', 'Salvar', { matchCase: false }).should('be.visible').click()
    cy.wait('@updateContato')

    cy.contains('Maria Atualizada').should('exist')
    cy.contains('Maria Teste').should('not.exist')
})
    it('Deve remover um contato', () => {
    cy.contains('Maria Atualizada')
    .parents('.contato')
    .find('button.delete').click()

    cy.on('window:confirm', () => true)
    cy.contains('Maria Atualizada').should('not.exist')
    })
})
