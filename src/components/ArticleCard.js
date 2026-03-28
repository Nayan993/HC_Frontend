import React, { useState } from 'react';

const ArticleCard = ({ article }) => {
  const [showFull, setShowFull] = useState(false);

  // Format createdAt date string (if exists)
  const formatDate = (dateString) => {
    if (!dateString) return '';
    const options = { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    return new Date(dateString).toLocaleString(undefined, options);
  };

  return (
    <>
      <div className="article-preview" onClick={() => setShowFull(true)}>
        <h4>{article.title}</h4>
        <p>{article.content.substring(0, 100)}...</p>
      </div>

      {showFull && (
        <div className="fullscreen-article">
          <div className="article-content-card">
            <button className="close-btn" onClick={() => setShowFull(false)}>X</button>
            <h2>{article.title}</h2>
            <p>{article.content}</p>
            <p className="contributor-info">
              Contributed by: {article.authorId?.name || 'Anonymous'}
            </p>
            <p className="article-date">
              Posted on: {formatDate(article.createdAt)}
            </p>
          </div>
        </div>
      )}
    </>
  );
};

export default ArticleCard;
