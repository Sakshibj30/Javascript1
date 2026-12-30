import { test, expect } from "@playwright/test"

test("Test Put API", async function({ request }) {

    const resp = await request.put("https://jsonplaceholder.typicode.com/posts/1", {
        data: {
            id: 1,
            title: "Updated title",
            body: "Updated body",
            userId: 1
        }
    });

    const body = await resp.json();
    console.log(body);

    expect(resp.status()).toBe(200);
    expect(body.title).toBe("Updated title");
    expect(body.body).toBe("Updated body");

});