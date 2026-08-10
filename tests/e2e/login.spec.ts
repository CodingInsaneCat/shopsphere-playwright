import { test, expect } from '../../fixtures/test';
import { Messages } from '../../data/messages';
import { Users } from '../../data/users';


test('Realizar login na página com sucesso',async ({loginPage}) => {

    await loginPage.open();
    await loginPage.login(Users.admin.username,Users.admin.password);
    await expect(
        loginPage.dashboardTitle
    ).toHaveText(Messages.loginSuccess);
});