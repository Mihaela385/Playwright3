import {request, expect} from '@playwright/test';

export async function registerUser(email: string, password: string){
const apiUrl = process.env.API_URL
const createRequestContext = await request.newContext();

const response = await createRequestContext.post(apiUrl + '/users/register', {
  data: {
  first_name: "testFirstName",
  last_name: "testLastName",
  dob: "1988-10-16",
  phone: "55555",
  email: email,
  password: password,
  address: {
    street: "Street 101",
    city: "New York",
    state: "Wakanda",
    country: "RO",
    postal_code: "5555"
  }
},
});

expect(response.status()).toBe(201);
return response.status();
}