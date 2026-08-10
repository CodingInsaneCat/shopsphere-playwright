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

test('Realizar login na página com erro',async ({loginPage}) => {

    await loginPage.open();
    await loginPage.login(Users.admin_error.username,Users.admin_error.password);
    await expect(
        loginPage.getErrorMessage(Messages.invalidCredentials)
    ).toBeVisible();
});