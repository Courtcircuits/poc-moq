import { env } from "cloudflare:workers";
import indexBody from "../public/index.html?raw";
import layout from "../public/layout.tpl.html?raw";

const PLACEHOLDER = /\{\{\s*\.(\w+)\s*\}\}/g;

// Substitutes `{{ .key }}` placeholders; values are inserted verbatim (raw HTML).
function render(template: string, values: Record<string, string>): string {
	return template.replace(PLACEHOLDER, (_, key: string) => {
		const value = values[key];
		if (value === undefined) throw new Error(`Missing template value: ${key}`);
		return value;
	});
}

// Static inputs: render once per isolate, not per request.
const indexPage = render(layout, { title: "moq-poc", body: indexBody });

export default {
	fetch(request): Response {
		if (new URL(request.url).pathname === "/") {
			return new Response(indexPage, {
				headers: { "content-type": "text/html; charset=utf-8" },
			});
		}
		return new Response(`Hello ${env.WORLD}!`);
	},
} satisfies ExportedHandler;
