import React, { useState, useEffect } from 'react';
import './ArticleSection.css';
import ArticleCard from './ArticleCard';

const categories = [
  'Frontend Development',
  'Backend Development',
  'Android Development',
  'iOS Development',
  'C++',
  'DSA',
  'CP',
  'Semesters'
];

const ArticleSection = () => {
  const [selectedCategory, setSelectedCategory] = useState('Web Development');
  const [articles, setArticles] = useState([]);
  const [newArticle, setNewArticle] = useState({
    title: '',
    content: '',
    category: 'Web Development',
  });
  const [manualAlert, setManualAlert] = useState(null); // { type, message }

  useEffect(() => {
    fetchArticles(selectedCategory);
  }, [selectedCategory]);

  const showAlert = (type, message) => {
    setManualAlert({ type, message });
    setTimeout(() => setManualAlert(null), 3000);
  };

  const fetchArticles = async (category) => {
    try {
      const res = await fetch(`https://hc-backend1.onrender.com/api/articles/${category}`);
      const data = await res.json();
      setArticles(data);
    } catch (err) {
      console.error('Error fetching articles:', err);
    }
  };

  const handleInput = (e) => {
    setNewArticle({ ...newArticle, [e.target.name]: e.target.value });
  };

  const handlePost = async () => {
    const userId = sessionStorage.getItem('userId');
    if (!userId) return showAlert('error', 'Please log in first.');

    try {
      const res = await fetch('https://hc-backend1.onrender.com/api/articles', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-user-id': userId,
        },
        body: JSON.stringify(newArticle),
      });

      const result = await res.json();
      if (res.ok) {
        showAlert('success', 'Article submitted successfully!');
        fetchArticles(selectedCategory);
        setNewArticle({ title: '', content: '', category: 'Web Development' });
      } else {
        showAlert('error', result.message || 'Failed to submit article.');
      }
    } catch (err) {
      console.error('Error posting article:', err);
      showAlert('error', 'Something went wrong while submitting.');
    }
  };

  return (
    <div className="article-section" id="article">
      {manualAlert && (
        <div className={`manual-alert ${manualAlert.type === 'success' ? 'success' : 'error'}`}>
          {manualAlert.message}
        </div>
      )}

      <h2 className="article-heading">Articles</h2>
      <p className="article-subheading">Explore topics contributed by fellow learners.</p>

      <div className="article-box">
        <div className="article-tabs">
          {categories.map((cat) => (
            <button
              key={cat}
              className={selectedCategory === cat ? 'tab active-tab' : 'tab'}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="article-list" id="contri">
          {articles.length === 0 ? (
            <p className="no-articles">Nothing to show here. Wanna contribute an article?</p>
          ) : (
            articles.map((article) => (
              <ArticleCard
                key={article._id}
                article={article}
                authorName={article.authorId?.name || 'Anonymous'}
                createdAt={article.createdAt}
              />
            ))
          )}
        </div>
      </div>

      <div className="contribute-section">
        <h3>Wanna contribute an article?</h3>
        <div className="form-container">
          <input
            type="text"
            name="title"
            placeholder="Article Title"
            value={newArticle.title}
            onChange={handleInput}
            required
            className="article-input"
          />
          <textarea
            name="content"
            placeholder="Write your article here..."
            value={newArticle.content}
            onChange={handleInput}
            required
            className="article-textarea"
          />
          <select
            name="category"
            value={newArticle.category}
            onChange={handleInput}
            className="article-select"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
          <button className="submit-article-btn" onClick={handlePost}>Post Article</button>
        </div>
      </div>
    </div>
  );
};

export default ArticleSection;
