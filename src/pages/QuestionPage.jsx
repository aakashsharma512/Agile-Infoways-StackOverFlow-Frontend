import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchQuestionById, voteQuestion, createAnswer, voteAnswer, createComment } from '../store/slices/questionThunks';
import { formatDate, formatDateTime, calculateVoteScore, validateAnswer, validateComment } from '../utils/helpers';
import toast from 'react-hot-toast';
import './styles/QuestionPage.css';

const QuestionPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { currentQuestion, loading } = useSelector((state) => state.questions);
  const { isAuthenticated } = useSelector((state) => state.auth);

  const [answerBody, setAnswerBody] = useState('');
  const [commentBody, setCommentBody] = useState('');
  const [activeCommentForm, setActiveCommentForm] = useState(null);
  const [answerError, setAnswerError] = useState('');
  const [commentError, setCommentError] = useState('');

  useEffect(() => {
    dispatch(fetchQuestionById(id));
  }, [dispatch, id]);

  const handleVote = (type, itemId, itemType) => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    if (itemType === 'question') {
      dispatch(voteQuestion({ questionId: itemId, voteType: type }));
    } else {
      dispatch(voteAnswer({ answerId: itemId, voteType: type }));
    }
  };

  const handleSubmitAnswer = async (e) => {
    e.preventDefault();
    setAnswerError('');
    
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    const validation = validateAnswer(answerBody);
    if (!validation.valid) {
      setAnswerError(validation.message);
      return;
    }

    const result = await dispatch(createAnswer({ questionId: id, body: answerBody }));
    if (result.type === 'questions/createAnswer/fulfilled') {
      setAnswerBody('');
      setAnswerError('');
      setTimeout(() => {
        dispatch(fetchQuestionById(id));
      }, 300);
    }
  };

  const handleSubmitComment = (e, questionId, answerId) => {
    e.preventDefault();
    setCommentError('');
    
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    const validation = validateComment(commentBody, questionId, answerId);
    if (!validation.valid) {
      setCommentError(validation.message);
      return;
    }

    dispatch(createComment({ body: commentBody, questionId, answerId }));
    setCommentBody('');
    setActiveCommentForm(null);
    setCommentError('');
    setTimeout(() => {
      dispatch(fetchQuestionById(id));
    }, 500);
  };


  if (loading) {
    return <div className="loading">Loading question...</div>;
  }

  if (!currentQuestion || !currentQuestion.question) {
    return <div className="loading">Question not found</div>;
  }

  const { question, answers = [], questionComments = [], userVotes = {} } = currentQuestion;

  return (
    <div className="container">
      <div className="question-page">
        <div className="question-detail">
          <div className="vote-section">
            <button
              className={`vote-button ${userVotes?.[`question_${question._id}`] === 'upvote' ? 'active' : ''}`}
              onClick={() => handleVote('upvote', question._id, 'question')}
            >
              ▲
            </button>
            <div className="vote-count">{calculateVoteScore(question.upvotes, question.downvotes)}</div>
            <button
              className={`vote-button ${userVotes?.[`question_${question._id}`] === 'downvote' ? 'active' : ''}`}
              onClick={() => handleVote('downvote', question._id, 'question')}
            >
              ▼
            </button>
          </div>
          <div className="question-main">
            <h1>{question.title}</h1>
            <div className="question-body">{question.body}</div>
            <div className="question-tags">
              {question.tags.map((tag, index) => (
                <span key={index} className="tag">{tag}</span>
              ))}
            </div>
            <div className="question-footer">
              <div className="author-info">
                <span>Asked by <strong>{question.author?.username}</strong></span>
                <span className="date">{formatDateTime(question.createdAt)}</span>
              </div>
            </div>

            <div className="comments-section">
              {questionComments?.map((comment) => (
                <div key={comment._id} className="comment">
                  <span>{comment.body}</span>
                  <span className="comment-author">— {comment.author?.username}</span>
                  <span className="comment-date">{formatDate(comment.createdAt)}</span>
                </div>
              ))}
              {isAuthenticated && (
                <button
                  className="btn-link"
                  onClick={() => setActiveCommentForm('question')}
                >
                  Add a comment
                </button>
              )}
              {activeCommentForm === 'question' && (
                <form
                  onSubmit={(e) => handleSubmitComment(e, question._id, null)}
                  className="comment-form"
                >
                  <textarea
                    value={commentBody}
                    onChange={(e) => {
                      setCommentBody(e.target.value);
                      setCommentError('');
                    }}
                    placeholder="Add a comment..."
                    required
                    rows="2"
                  />
                  {commentError && <div className="error-message">{commentError}</div>}
                  <div>
                    <button type="submit" className="btn btn-primary">Submit</button>
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => {
                        setActiveCommentForm(null);
                        setCommentBody('');
                        setCommentError('');
                      }}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>

        <div className="answers-section">
          <h2>{answers?.length || 0} {answers?.length === 1 ? 'Answer' : 'Answers'}</h2>
          {answers?.map((answer) => (
            <div key={answer._id} className="answer-card">
              <div className="vote-section">
                <button
                  className={`vote-button ${userVotes?.[`answer_${answer._id}`] === 'upvote' ? 'active' : ''}`}
                  onClick={() => handleVote('upvote', answer._id, 'answer')}
                >
                  ▲
                </button>
                <div className="vote-count">{calculateVoteScore(answer.upvotes, answer.downvotes)}</div>
                <button
                  className={`vote-button ${userVotes?.[`answer_${answer._id}`] === 'downvote' ? 'active' : ''}`}
                  onClick={() => handleVote('downvote', answer._id, 'answer')}
                >
                  ▼
                </button>
              </div>
              <div className="answer-main">
                <div className="answer-body">{answer.body}</div>
                <div className="answer-footer">
                  <div className="author-info">
                    <span>Answered by <strong>{answer.author?.username}</strong></span>
                    <span className="date">{formatDateTime(answer.createdAt)}</span>
                  </div>
                </div>

                <div className="comments-section">
                  {answer.comments?.map((comment) => (
                    <div key={comment._id} className="comment">
                      <span>{comment.body}</span>
                      <span className="comment-author">— {comment.author?.username}</span>
                      <span className="comment-date">{formatDateTime(comment.createdAt)}</span>
                    </div>
                  ))}
                  {isAuthenticated && (
                    <button
                      className="btn-link"
                      onClick={() => setActiveCommentForm(`answer_${answer._id}`)}
                    >
                      Add a comment
                    </button>
                  )}
                  {activeCommentForm === `answer_${answer._id}` && (
                    <form
                      onSubmit={(e) => handleSubmitComment(e, null, answer._id)}
                      className="comment-form"
                    >
                      <textarea
                        value={commentBody}
                        onChange={(e) => {
                          setCommentBody(e.target.value);
                          setCommentError('');
                        }}
                        placeholder="Add a comment..."
                        required
                        rows="2"
                      />
                      {commentError && <div className="error-message">{commentError}</div>}
                      <div>
                        <button type="submit" className="btn btn-primary">Submit</button>
                        <button
                          type="button"
                          className="btn btn-secondary"
                          onClick={() => {
                            setActiveCommentForm(null);
                            setCommentBody('');
                            setCommentError('');
                          }}
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {isAuthenticated ? (
          <div className="answer-form-section">
            <h2>Your Answer</h2>
            <form onSubmit={handleSubmitAnswer}>
              <div className="form-group">
                <textarea
                  value={answerBody}
                  onChange={(e) => {
                    setAnswerBody(e.target.value);
                    setAnswerError('');
                  }}
                  placeholder="Write your answer here..."
                  required
                  rows="8"
                />
                {answerError && <div className="error-message">{answerError}</div>}
                {!answerError && <small>Minimum 20 characters required</small>}
              </div>
              <button type="submit" className="btn btn-primary">Post Answer</button>
            </form>
          </div>
        ) : (
          <div className="login-prompt">
            <p>Please <a href="/login">login</a> to post an answer.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default QuestionPage;

