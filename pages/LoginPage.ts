import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {
  readonly page: Page;

  // Elems Fixos da Tela
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly dashboardTitle: Locator;
  readonly alertBanner: Locator;

  constructor(page: Page) {
    this.page = page;

    // Locators focados em acessibilidade e resiliência
    this.usernameInput = page.getByPlaceholder('Username');
    this.passwordInput = page.getByPlaceholder('Password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
    
    // Locators do OrangeHRM (OXD Design System)
    this.dashboardTitle = page.locator('.oxd-topbar-header-title');
    this.alertBanner = page.locator('.oxd-alert-content-text');
  }

  /**
   * Navega para a página de Login do OrangeHRM
   */
  async open(): Promise<void> {
    await this.page.goto('https://opensource-demo.orangehrmlive.com/', {
      waitUntil: 'domcontentloaded',
    });
  }

  /**
   * Executa o fluxo de autenticação completo
   */
  async login(username?: string, password?: string): Promise<void> {
    if (username) await this.usernameInput.fill(username);
    if (password) await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  /**
   * Retorna o locator da mensagem de erro filtrando dinamicamente pelo texto esperado.
   * Exemplo de uso: await expect(loginPage.getErrorMessage('Invalid credentials')).toBeVisible();
   */
  getErrorMessage(message: string): Locator {
    return this.alertBanner.filter({ hasText: message });
  }
}