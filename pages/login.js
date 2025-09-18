import testData from '../test-data.json'

exports.LoginPage = class LoginPage {
    constructor(page) {

        this.page = page
        this.login_link =page.getByRole('link', { name: 'Log in' })
        this.username_texbox = page.locator('#loginusername')
        this.password_texbox = page.locator('#loginpassword')
        this.login_button = page.getByRole('button', { name: 'Log in' })
        this.product_store_link =page.getByRole('link', { name: 'PRODUCT STORE' })

    }
    async gotoLoginPage(){
        await this.page.goto(testData.baseURL);
    }
    async login(username, password){
        await this.login_link.click()
        await this.username_texbox.fill(username)
        await this.password_texbox.fill(password)
        this.page.once('dialog', async (dialog) => {
        console.log(`Dialog message: ${dialog.message()}`);
        await dialog.dismiss();
        });
        await this.login_button.click()


    }

}