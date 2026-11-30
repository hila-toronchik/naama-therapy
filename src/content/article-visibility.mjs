export function isArticlePublished(article, now = new Date()) {
	const publishedAt = new Date(article.data.publishedAt);
	return !article.data.draft && publishedAt.valueOf() <= now.valueOf();
}

export function isArticleVisible(article) {
	return import.meta.env?.DEV || isArticlePublished(article);
}
