import { test, expect, request } from '@playwright/test';
const BASE_URL = 'http://jsonplaceholder.typicode.com';
test.describe('API Testing with Playwright', () => {

    // TEST 1: GET request

    test('GET — Fetch a single post', async ({ request }) => {
   const response = await request.get(`${BASE_URL}/posts/1`);
   //Assert: Status code is 200 (OK)
   expect(response.status()).toBe(200);
   //Parse the response body as JSON
   const body = await response.json();
   //Assert: Response has expected fields
   expect(body.id).toBe(1);
   expect(body).toHaveProperty('title');
   expect(body).toHaveProperty('body');
   expect(body).toHaveProperty('userId');
   console.log('Fetched post:', body.title);
 });

 // TEST 2: GET all posts

 test('GET — Fetch all posts and verify count', async ({ request }) => {
   const response = await request.get(`${BASE_URL}/posts`);
   expect(response.status()).toBe(200);
   const body = await response.json();
   //Assert: Returns an array
   expect(Array.isArray(body)).toBe(true);
   //Assert: Has 100 posts (known from this API)
   expect(body.length).toBe(100);
   console.log('Total posts:', body.length);
 });

 // TEST 3: POST request

 test('POST — Create a new post', async ({ request }) => {
   const response = await request.post(`${BASE_URL}/posts`, {
     data: {
       title:  'Playwright API Test',
       body:   'This post was created by Playwright',
       userId: 1,
     },
   });
   //Assert: Status 201 = Created successfully
   expect(response.status()).toBe(201);
   const body = await response.json();
   //Assert: Response echoes back what we sent
   expect(body.title).toBe('Playwright API Test');
   expect(body.userId).toBe(1);
   expect(body.id).toBeDefined();
   console.log('Created post ID:', body.id);
 });

 // TEST 4: PUT request

 test('PUT — Update an existing post', async ({ request }) => {
   const response = await request.put(`${BASE_URL}/posts/1`, {
     data: {
       id:     1,
       title:  'Updated by Playwright',
       body:   'This post was updated',
       userId: 1,
     },
   });
   //Assert: Status 200 = Updated successfully
   expect(response.status()).toBe(200);
   const body = await response.json();
   expect(body.title).toBe('Updated by Playwright');
   console.log('Updated title:', body.title);
 });

 // TEST 5: PATCH request

 test('PATCH — Update only the title of a post', async ({ request }) => {
   const response = await request.patch(`${BASE_URL}/posts/1`, {
     data: {
       title: 'Patched title by Playwright',
     },
   });
   expect(response.status()).toBe(200);
   const body = await response.json();
   expect(body.title).toBe('Patched title by Playwright');
   console.log('Patched title:', body.title);
 });

 // TEST 6: DELETE request

 test('DELETE — Delete a post', async ({ request }) => {
   const response = await request.delete(`${BASE_URL}/posts/1`);
   //Assert: Status 200 = Deleted successfully
   expect(response.status()).toBe(200);
   console.log('Post deleted, status:', response.status());
 });

 // TEST 7: Negative test

 test('GET — Non-existent post returns 404', async ({ request }) => {
   const response = await request.get(`${BASE_URL}/posts/99999`);
   //Assert: Status 404 = Not Found
   expect(response.status()).toBe(404);
   console.log('Status for missing post:', response.status());
 });

 // TEST 8: Response headers check

 test('GET — Response has correct content-type header', async ({ request }) => {
   const response = await request.get(`${BASE_URL}/posts/1`);
   //Assert: Content-Type header contains 'application/json'
   const contentType = response.headers()['content-type'];
   expect(contentType).toContain('application/json');
   console.log('Content-Type:', contentType);
 });
});