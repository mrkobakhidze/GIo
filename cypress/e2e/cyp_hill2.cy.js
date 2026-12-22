
// Test Case 3: Login User with incorrect email and password
// 1. Launch browser // 2. Navigate to url 'http://automationexercise.com'
describe('Test Case 3: Login with incorrect data',()=>{
    it('სhould display an error after incorrect data', ()=>{
        cy.visit('https://automationexercise.com')
        // 3. Verify that home page is visible successfully
        cy.url().should('include','automationexercise.com')
        cy.get('header').should('be.visible')
        // 4. Click on 'Signup / Login' button
        cy.get('[href="/login"]').click()
        // 5. Verify 'Login to your account' is visible
        cy.contains('Login to your account').should('be.visible')
        // 6. Enter incorrect email address and password
        cy.get('[data-qa="login-email"]').type('incorrect@mail.com')
        cy.get('[data-qa="login-password"]').type('invorrectpassword')

        // 7. Click 'login' button
        cy.get('[data-qa="login-button"]').click()
        // 8. Verify error 'Your email or password is incorrect!' is visible
        cy.contains('Your email or password is incorrect!').should('be.visible')
    })
})