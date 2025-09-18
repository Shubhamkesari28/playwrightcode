import { test, expect } from '../fixtures/authFixture'
import { HomePage } from '../pages/Homepage'

test('Home Page',async ({loggedInPage})=>{
   const Home= new HomePage(loggedInPage)
   await Home.isLoaded()   
})

