import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { fetchQuestions } from '../store/slices/questionThunks';
import { useDebounce } from '../hooks/useDebounce';
import { formatDate, calculateVoteScore } from '../utils/helpers';
import { SORT_OPTIONS, DEBOUNCE_DELAY } from '../utils/constants';
import './styles/Dashboard.css';

const Dashboard = () => {
  const dispatch = useDispatch();
  const { questions, loading, pages } = useSelector((state) => state.questions);
  const [search, setSearch] = useState('');
  const [tag, setTag] = useState('');
  const [sort, setSort] = useState('newest');
  const [currentPage, setCurrentPage] = useState(1);

  const debouncedSearch = useDebounce(search, DEBOUNCE_DELAY);

  useEffect(() => {
    dispatch(fetchQuestions({ search: debouncedSearch, tag, sort, page: currentPage }));
  }, [dispatch, debouncedSearch, tag, sort, currentPage]);

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
    setCurrentPage(1);
  };

  const handleTagClick = (tagName) => {
    setTag(tag === tagName ? '' : tagName);
    setCurrentPage(1);
  };


  return (
    <div className="container">
      <div className="dashboard-header">
        <h1>All Questions</h1>
        <div className="search-container">
          <input
            type="text"
            placeholder="Search questions..."
            value={search}
            onChange={handleSearchChange}
            className="search-input"
          />
        </div>
        <div className="sort-container">
          <label>Sort by: </label>
          <select value={sort} onChange={(e) => { setSort(e.target.value); setCurrentPage(1); }}>
            <option value={SORT_OPTIONS.NEWEST}>Newest</option>
            <option value={SORT_OPTIONS.OLDEST}>Oldest</option>
            <option value={SORT_OPTIONS.MOST_VOTED}>Most Voted</option>
            <option value={SORT_OPTIONS.MOST_ANSWERED}>Most Answered</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="loading">Loading questions...</div>
      ) : questions.length === 0 ? (
        <div className="no-questions">No questions found</div>
      ) : (
        <>
          <div className="questions-list">
            {questions.map((question) => (
              <div key={question._id} className="question-card">
                  <div className="question-stats">
                  <div className="stat-item">
                    <div className="stat-value">{calculateVoteScore(question.upvotes, question.downvotes)}</div>
                    <div className="stat-label">votes</div>
                  </div>
                  <div className="stat-item">
                    <div className="stat-value">{question.answersCount}</div>
                    <div className="stat-label">answers</div>
                  </div>
                  <div className="stat-item">
                    <div className="stat-value">{question.views}</div>
                    <div className="stat-label">views</div>
                  </div>
                </div>
                <div className="question-content">
                  <Link to={`/question/${question._id}`}>
                    <h3>{question.title}</h3>
                  </Link>
                  <p className="question-excerpt">{question.body.substring(0, 150)}...</p>
                  <div className="question-meta">
                    <div className="question-tags">
                      {question.tags.map((tag, index) => (
                        <span
                          key={index}
                          className="tag"
                          onClick={(e) => {
                            e.preventDefault();
                            handleTagClick(tag);
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="question-author">
                      <span>asked by {question.author?.username || 'Unknown'}</span>
                      <span className="question-date">{formatDate(question.createdAt)}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {pages > 1 && (
            <div className="pagination">
              <button
                onClick={() => setCurrentPage(currentPage - 1)}
                disabled={currentPage === 1}
                className="btn btn-secondary"
              >
                Previous
              </button>
              <span>Page {currentPage} of {pages}</span>
              <button
                onClick={() => setCurrentPage(currentPage + 1)}
                disabled={currentPage === pages}
                className="btn btn-secondary"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Dashboard;

