import React, { useEffect, useState } from 'react';
import './Leaderboard.css';

export default function Leaderboard() {
  const [users, setUsers] = useState([]);
  const [currentDate, setCurrentDate] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const usersPerPage = 10;

  useEffect(() => {
    const today = new Date();
    const formatted = today.toLocaleDateString('en-IN', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
    setCurrentDate(formatted);

    const fetchLeaderboard = async () => {
      try {
        const res = await fetch('https://hc-backend1.onrender.com/api/leaderboard');
        const data = await res.json();

        const filtered = data
          .filter(user => user.leetcode)
          .map((user, index) => ({
            ...user,
            rank: index + 1,
            totalSolved: user.totalSolved || 0,
            solvedToday: user.solvedToday || 0,
          }));

        setUsers(filtered);
      } catch (err) {
        console.error('Failed to fetch leaderboard:', err);
      }
    };

    fetchLeaderboard();
  }, []);

  // Pagination logic
  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = users.slice(indexOfFirstUser, indexOfLastUser);

  const handleNext = () => {
    const totalPages = Math.ceil(users.length / usersPerPage);
    if (currentPage < totalPages) {
      setCurrentPage(prev => prev + 1);
    }
  };
return (
  <div className="leaderboard-section">
    <h2 className="leaderboard-heading">🏆 LeetCode Leaderboard</h2>
    <p className="leaderboard-date">
      Showing data for: <strong>{currentDate}</strong>
    </p>

    <p className="leaderboard-subtext">
      <span>Add your LeetCode username from your profile to get featured.</span>
    </p>

    <div style={{ overflowX: 'auto' }}>
      <table className="leaderboard-table">
        <thead>
          <tr>
            <th>Rank</th>
            <th>Name</th>
            <th>Total Solved</th>
            <th>Solved Today</th>
          </tr>
        </thead>
        <tbody>
          {currentUsers.map((user, index) => (
            <tr key={`${user.leetcode}-${index}`}>
              <td>
                {user.rank === 1
                  ? '🥇'
                  : user.rank === 2
                  ? '🥈'
                  : user.rank === 3
                  ? '🥉'
                  : `#${user.rank}`}
              </td>
              <td>{user.name}</td>
              <td>{user.totalSolved}</td>
              <td>{user.solvedToday}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    {/* Page Indicator */}
    <p className="leaderboard-page-indicator">
      Page {currentPage} of {Math.ceil(users.length / usersPerPage) || 1}
    </p>

    {/* Pagination Controls */}
    <div className="leaderboard-pagination">
      <button
        onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
        disabled={currentPage === 1}
      >
        ← Previous
      </button>

      <button className="active">{currentPage}</button>

      <button
        onClick={() => setCurrentPage(prev =>
          Math.min(prev + 1, Math.ceil(users.length / usersPerPage))
        )}
        disabled={indexOfLastUser >= users.length}
      >
        Next →
      </button>
    </div>
  </div>
);

}
