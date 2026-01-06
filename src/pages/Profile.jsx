import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { get } from '../utils/api';
import { formatDate, calculateVoteScore } from '../utils/helpers';
import { API_ENDPOINTS } from '../utils/constants';
import './styles/Profile.css';

const Profile = () => {
  const { id } = useParams();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      const result = await get(API_ENDPOINTS.USERS.PROFILE(id));
      if (result.success) {
        const responseData = result.data;
        if (responseData.data) {
          setProfile(responseData.data);
        } else if (responseData.user) {
          setProfile(responseData);
        } else {
          setProfile(null);
        }
      } else {
        setProfile(null);
      }
      setLoading(false);
    };

    fetchProfile();
  }, [id]);

  if (loading) {
    return <div className="loading">Loading profile...</div>;
  }

  if (!profile) {
    return <div className="container">User not found</div>;
  }

  const userData = profile.user || {};
  const questions = profile.questions || [];
  const answers = profile.answers || [];

  return (
    <div className="container">
      <div className="profile-page">
        <div className="profile-header">
          <div className="profile-info">
            <h1>{userData.username}</h1>
            <div className="reputation">
              <strong>Reputation:</strong> {userData.reputation || 0}
            </div>
            <div className="member-since">
              Member since {formatDate(userData.createdAt)}
            </div>
          </div>
        </div>

        <div className="profile-content">
          <div className="profile-section">
            <h2>Questions ({questions.length})</h2>
            {questions.length === 0 ? (
              <p>No questions yet</p>
            ) : (
              <div className="questions-list">
                {questions.map((question) => (
                  <div key={question._id} className="profile-item">
                    <Link to={`/question/${question._id}`}>
                      <h3>{question.title}</h3>
                    </Link>
                    <div className="item-meta">
                      <span>{calculateVoteScore(question.upvotes, question.downvotes)} votes</span>
                      <span>{question.answersCount || 0} answers</span>
                      <span>{formatDate(question.createdAt)}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="profile-section">
            <h2>Answers ({answers.length})</h2>
            {answers.length === 0 ? (
              <p>No answers yet</p>
            ) : (
              <div className="answers-list">
                {answers.map((answer) => (
                  <div key={answer._id} className="profile-item">
                    <Link to={`/question/${answer.question?._id || answer.question}`}>
                      <h3>{answer.question?.title || 'Question'}</h3>
                    </Link>
                    <p className="answer-excerpt">{answer.body ? answer.body.substring(0, 150) + '...' : ''}</p>
                    <div className="item-meta">
                      <span>{calculateVoteScore(answer.upvotes, answer.downvotes)} votes</span>
                      <span>{formatDate(answer.createdAt)}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;

