import React from 'react'
import latestNews from '../../assets/data/latestNews.json'

const LatestNews = () => {
  return (
    <div style={{backgroundColor: 'white', borderRadius: '20px', padding: '8px', boxShadow: "0 0 8px rgba(0,0,0,0.1)"}}>
      <h3 style={{ marginBottom: "10px" }}>Latest News</h3>

      {latestNews.map((news) => (
        <div
          key={news.id}
          style={{
            marginBottom: "15px",
            padding: "10px",
            borderBottom: "1px solid #ddd",
          }}
        >
          <h4 style={{ margin: "0 0 5px 0" }}>{news.title}</h4>
          <p style={{ margin: "0 0 5px 0", color: "#555" }}>
            {news.description}
          </p>
          <small style={{ color: "#999" }}>{news.date}</small>
        </div>
      ))}
    </div>
  );
};

export default LatestNews;
