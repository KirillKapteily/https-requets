import axios from "axios";
import { useState, useEffect } from "react";
axios.defaults.baseURL = "https://hn.algolia.com/api";

const ArticleList = ({ articles }) => {
    return (
        <ul>
            {articles.map(({ objectID, url, title }) => (
                <li key={objectID}>
                    <h2>{title}</h2>
                    <a href={url}>{title}</a>
                </li>
            ))}
        </ul>
    )
}

export default function Search() {
    const [articles, setArticles] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState("");

    useEffect(() => {
        setIsLoading(true)
        const fetchArticles = async () => {
            try {
                const response = await axios.get("/v1/search?query=react");
                setArticles(response.data.hits)
                setIsLoading(false)
            } catch (err) {
                console.log(err);
            }
        }

        fetchArticles();
    }, [])

    return (
<div>
    <input type="text" />
            {/* {isLoading ? <p>Loading...</p> : <ArticleList articles={articles} />} */}
</div>
    )
}