export async function fetchWikipediaPage(title: string) {
	const response = await fetch(`https://en.wikipedia.org/w/rest.php/v1/page/${title}/html`)
	if (response.status === 404) throw new Error("Page not found")
	if (response.ok !== true) throw new Error("Failed to fetch page", {cause: response.statusText})

	const html = await response.text()
	return {
		title,
		html,
	}
}
