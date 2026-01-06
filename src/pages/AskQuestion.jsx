import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { createQuestion } from '../store/slices/questionThunks';
import './styles/AskQuestion.css';

const AskQuestion = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading } = useSelector((state) => state.questions);

  const [formData, setFormData] = useState({
    title: '',
    body: '',
    tags: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const tags = formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag);
    const result = await dispatch(createQuestion({
      title: formData.title,
      body: formData.body,
      tags,
    }));
    
    if (result.type === 'questions/createQuestion/fulfilled' && result.payload) {
      const questionId = result.payload._id || result.payload.id;
      if (questionId) {
        navigate(`/question/${questionId}`);
      }
    }
  };

  return (
    <div className="container">
      <div className="ask-question">
        <h1>Ask a Question</h1>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Title</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Be specific and imagine you're asking a question to another person"
              required
              minLength={10}
            />
            <small>Minimum 10 characters</small>
          </div>
          <div className="form-group">
            <label>Body</label>
            <textarea
              name="body"
              value={formData.body}
              onChange={handleChange}
              placeholder="Include all the information someone would need to answer your question"
              required
              minLength={20}
              rows="2"
            />
            <small>Minimum 20 characters</small>
          </div>
          <div className="form-group">
            <label>Tags</label>
            <input
              type="text"
              name="tags"
              value={formData.tags}
              onChange={handleChange}
              placeholder="Add tags separated by commas (e.g., javascript, react, nodejs)"
            />
            <small>Add up to 5 tags to help others find your question</small>
          </div>
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Posting...' : 'Post Your Question'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AskQuestion;

