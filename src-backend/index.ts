import { fetchWikipediaPage } from "./wikpedia";

const bundle = await import("../src-frontend/index.html", {with:{type:"html"}})

Bun.serve({
	port: 3000,
	development: true,
	routes: {
		"/": bundle.default,
		"/api/page/:title": async (request) => {
			const title = request.params.title
			const page = await fetchWikipediaPage(title)
			return new Response(page.html)
		}
	}
})
