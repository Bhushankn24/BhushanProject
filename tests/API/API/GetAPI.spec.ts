
import { test, expect } from '@playwright/test';

test('API Get Request Test', async ({ request }) => {

    const response = await request.get(
        'https://api.restful-api.dev/collections'
    );

    expect(response.status()).toBe(403);

    const responseBody = await response.text();

    console.log(responseBody);
});
