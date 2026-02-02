import "./wikipedia-article.css"
import { useEffect, useState } from "react"

export function WikipediaArticle({
	title
}: {
	title: string
	}) {
	const [content, setContent] = useState<string | null>(null)

	useEffect(() => {
		fetch(`/api/page/${encodeURIComponent(title)}`).then(response => {
			return response.text()
		}).then(data => {
			setContent(data)
		})
	}, [title])

	console.log(content)

	if (!content)
		return <div className="WikipediaArticle loading"></div>

	// biome-ignore lint/security/noDangerouslySetInnerHtml: for testing
	return (<div className="WikipediaArticle content" dangerouslySetInnerHTML={{__html: content}}></div>
	)
}
