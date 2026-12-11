import { exports } from "cloudflare:workers";
import { expect, it } from "vite-plus/test";

it("renders index.html inside the layout at /", async () => {
	const response = await exports.default.fetch("https://example.com/");
	expect(response.status).toBe(200);
	expect(response.headers.get("content-type")).toBe("text/html; charset=utf-8");
	const html = await response.text();
	expect(html).toMatch(/<title>moq-poc<\/title>/);
	expect(html).toMatch(/<body>\s*<h1>Hi<\/h1>\s*<\/body>/);
	expect(html).not.toContain("{{");
});

it("responds using the configured Worker binding off the root path", async () => {
	const response = await exports.default.fetch("https://example.com/hello");
	expect(response.status).toBe(200);
	expect(await response.text()).toBe("Hello World!");
});
