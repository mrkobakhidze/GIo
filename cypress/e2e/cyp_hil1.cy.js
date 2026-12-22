// Test Case 1: Register User
// 1. Launch browser & // 2. Navigate to url 'http://automationexercise.com'
describe('Test Case 1: Register User', () => {
  it('registration', () => {
    cy.visit('https://automationexercise.com');
    // 3. Verify that home page is visible successfully
    // 4. Click on 'Signup / Login' button
    cy.contains('Signup / Login').click();
    // 5. Verify 'New User Signup!' is visible
    cy.contains('New User Signup!').should('be.visible')
    // 6. Enter name and email address
    cy.get('[data-qa="signup-name"]').type('testUser')
    cy.get('[data-qa="signup-email"]').type('testUser+78@gmail.com')
    // 8. Click 'Signup' button
    cy.get('[data-qa="signup-button"]').click()
    // 8. Verify that 'ENTER ACCOUNT INFORMATION' is visible
    cy.contains('Enter Account Information').should('be.visible')
    // 9. Fill details: Title, Name, Email, Password, Date of birth
    cy.get('#id_gender1').check()
    cy.get('[data-qa="name"]').should('have.value','testUser')
    cy.get('[data-qa="email"]').should('have.value','testUser+78@gmail.com')
    cy.get('[data-qa="password"]').type('login')
    cy.get('[data-qa="days"]').select("5")
    cy.get('[data-qa="months"]').select("12")
    cy.get('[data-qa="years"]').select("1995")
    // 10. Select checkbox 'Sign up for our newsletter!'
    cy.get('[name="newsletter"]').check()
    // 11. Select checkbox 'Receive special offers from our partners!'
    cy.get('[name="optin"]').check()
    // 12. Fill details: First name, Last name, Company, Address, Address2, Country, State, City, Zipcode, Mobile Number
    cy.get('[data-qa="first_name"]').type('Giorgi')
    cy.get('[data-qa="last_name"]').type('Kobakhidze')
    cy.get('[data-qa="company"]').type("k.INC.")
    cy.get('[data-qa="address"]').type('Gori')
    cy.get('[data-qa="country"]').select('Canada')
    cy.get('[data-qa="state"]').type('OT')
    cy.get('[data-qa="city"]').type('OT')
    cy.get('[data-qa="zipcode"]').type('0370')
    cy.get('[data-qa="mobile_number"]').type('598568898')
    // 13. Click 'Create Account button'
    cy.get('[data-qa="create-account"]').click()
    // 14. Verify that 'ACCOUNT CREATED!' is visible
    cy.contains('Account Created!').should('be.visible')
    // 15. Click 'Continue' button
    cy.get('[data-qa="continue-button"]').click()
    // 16. Verify that 'Logged in as username' is visible
    cy.contains('Logged in as testUser').should('be.visible')
    // 17. Click 'Delete Account' button
    cy.contains('Delete Account').click()
    // 18. Verify that 'ACCOUNT DELETED!' is visible and click 'Continue' button
    cy.get('[data-qa="account-deleted"]').should('be.visible')
    cy.get('[data-qa="continue-button"]').click()


})
})