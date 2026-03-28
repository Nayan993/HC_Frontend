import { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import ManualAlert from './ManualAlert';
import Home from '../pages/Home'; // Import Home to show it temporarily

const ProtectedRoute = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [showAlert, setShowAlert] = useState(false);
  const [isAuthorized, setIsAuthorized] = useState(null); // null = loading, true/false after check

  useEffect(() => {
    const userId = sessionStorage.getItem('userId');
    if (!userId) {
      setShowAlert(true);
      setIsAuthorized(false); // Not allowed
      setTimeout(() => {
        navigate('/', { replace: true });
      }, 1500);
    } else {
      setIsAuthorized(true); // Allowed
    }
  }, [navigate]);

  if (isAuthorized === null) {
    // Still checking: Show nothing yet or a loader if you want
    return null;
  }

  return (
    <>
      {showAlert && <ManualAlert message="Please re-login to access this page." />}
      {isAuthorized ? children : <Home />} {/* Show Home if unauthorized */}
    </>
  );
};

export default ProtectedRoute;
