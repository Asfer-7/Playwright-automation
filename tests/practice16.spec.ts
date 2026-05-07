import {test, expect} from '../fixtures/customfixtures';

const loginData = [
    {
        scenario: 'Valid crednetials',
        username: 'student',
        password: 'Password123',
        expected: 'success',
    },
    {
        scenario: 'Invalid username',
        username: 'wronguser',
        password: 'Password123',
        expected: 'Your username is invalid!',
    },
    {
        scenario: 'Invalid password',
        username: 'student',
        password: 'wrongpassword',
        expected: 'Your password is invalid',
    },
    {
        scenario: 'Empty username',
        username: '',
        password: 'Password123',
        expected: 'Your username is invalid',
    },
    {
        scenario: 'Empty password',
        username: 'student',
        password: '',
        expected: 'Your password is invalid',
    },
];

test.describe('Data-driven Login Tests', () =>{
    for (const data of loginData){
        test (`Login test: ${data.scenario}`, async({ loginPage, dashboardPage})=>{
            await loginPage.login(data.username, data.password);
            if (data.expected === 'success'){
                const heading = await dashboardPage.getHeadingText();
                expect(heading).toContain('Logged In Successfully');
            }else{
                const error = await loginPage.getErrorMessage();
                expect(error).toContain(data.expected);
            }
        });
    }
});