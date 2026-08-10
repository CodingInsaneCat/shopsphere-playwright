import {test , expect} from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { Messages } from '../../data/messages';
import { Users } from '../../data/users';


test('Ralizar login na página com sucesso',async ({page}) => {
    
    const loginPage = new LoginPage(page);
    
    await loginPage.open();

    await loginPage.login(Users.admin.username,Users.admin.password);

    await expect(
        loginPage.dashboardTitle
    ).toHaveText(Messages.loginSuccess);
});