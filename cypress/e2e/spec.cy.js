describe('Login Projesi Testleri', () => {
  beforeEach(() => {
    // Kendi projenin çalıştığı localhost adresini ziyaret et
    cy.visit('http://localhost:5173'); 
  });

  it('Başarılı form doldurulduğunda success sayfası açılıyor', () => {
    cy.get('input[name="email"]').type('emir@test.com');
    cy.get('input[name="password"]').type('Sifre123.');
    cy.get('input[name="terms"]').check();
    cy.get('button[type="submit"]').should('not.be.disabled').click();
    cy.contains('Giriş Başarılı!').should('be.visible');
  });

  it('Hatalı durumlarda buton disabled kalıyor ve mesajlar görünüyor', () => {
    // Yanlış email
    cy.get('input[name="email"]').type('gecersiz-mail');
    cy.contains('Geçerli bir email adresi giriniz.').should('be.visible');
    cy.get('button[type="submit"]').should('be.disabled');

    // Email ve şifre yanlış (2 hata mesajı)
    cy.get('input[name="password"]').type('123');
    cy.get('p').should('have.length.at.least', 2);
  });
});