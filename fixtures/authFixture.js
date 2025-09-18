import {test as base} from'@playwright/test'
import { LoginPage } from '../pages/login'
import testData from '../test-data.json'

export const test =base.extend({
    loggedInPage: async({page},use)=>{
        const login=new LoginPage(page);
        await login.gotoLoginPage();
        await login.login(testData.validuser.username, testData.validuser.password);
        await login.product_store_link.waitFor()
        await use (page)
    }
})
export { expect } from '@playwright/test'
