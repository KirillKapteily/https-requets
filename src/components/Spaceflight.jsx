import { useState, useEffect, use } from "react";
import axios from "axios";
import "../styles/Spaceflight.scss"
axios.defaults.baseURL = "https://api.spaceflightnewsapi.net/v4";

const ArticleBase = ({ articles }) => {
    return (
        <ul className="article__list">
            {
                articles.map(({
                    id,
                    title,
                    url,
                    image_url,
                    summary,
                    published_at,
                    news_site
                }) => (
                    <li className="article__item" key={id}>
                        <img src={image_url} alt={title} width="250" className="item__img"/>
                        <h2>{title}</h2>
                        <p>Summary: {summary}</p>
                        <p>{news_site}</p>
                        <p>Published: {published_at}</p>
                        <a href={url}>full article</a>
                    </li>
                ))
            }
        </ul>
    )
}

export default function Spaceflight() {
    const [articles, setArticles] = useState([]);
    const [searchQuery, setSearchQuery] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchArts = async () => {
        setIsLoading(true);
        try {
            const response = await axios.get(`/articles/?search=${searchQuery}`);
            setArticles(response.data.results);
            setIsLoading(false);
        } catch (error) {
            console.log("I think there's been a glitch, oh, yeah", error);
            setError(error);
        } finally {
            setIsLoading(false);
        }
    }

    const handleSearch = async (event) => {
        event.preventDefault();
        fetchArts();
    }

    useEffect(() => {
        fetchArts();
    }, [])

    return (
        <div>
            <form onSubmit={handleSearch}>
                <input type="text"
                    placeholder="Search..."
                    className="search__inp"
                    value={searchQuery}
                    onChange={((event) => setSearchQuery(event.target.value))}
                />
                <button type="submit" className="search__btn">Search</button>
            </form>

            {error && <p>Uh-oh! Something went wrong, try again later</p>}
            {isLoading ? <p className="loading"></p> :( articles.length > 0 ? <ArticleBase articles={articles}/> : <h1>try searching for something else</h1>)}
                 {/* {isLoading ? <p className="loading"></p> : <ArticleBase articles={articles}/>} */}
        </div>
    )
}
