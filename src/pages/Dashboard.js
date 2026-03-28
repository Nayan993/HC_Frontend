import React, { useState } from 'react';
import DashboardNavbar from '../components/DashboardNavbar';
import YourProfile from '../components/YourProfile'; // ✅ import the modal
import ResourcesSection from '../components/ResourcesSection';
import McaResources from '../components/McaResources';
import ArticleSection from '../components/ArticleSection';
import DashboardFooter from '../components/DashboardFooter';
import Leaderboard from '../components/Leaderboard';
import FeedbackForm from '../components/FeedbackForm';
import AssignmentSection from '../components/Assignment';
import UploadAssignment from '../components/UploadAssignment';
import SendEmail from '../components/SendEmail';
import FreeBooks from '../components/FreeBooks';
const Dashboard = () => {
  const [showProfile, setShowProfile] = useState(false);

  const handleOpenProfile = () => setShowProfile(true);
  const handleCloseProfile = () => setShowProfile(false);

  return (
    <div>
      <DashboardNavbar onProfileClick={handleOpenProfile} />
      <ResourcesSection/>
      <McaResources/>
      <FreeBooks/>
      <Leaderboard/>
      <AssignmentSection/>
      <ArticleSection/>
      <UploadAssignment/>
      <FeedbackForm/>
      <SendEmail/>
      <DashboardFooter/>

      {/* Place the profile modal OUTSIDE navbar */}
      {showProfile && (
        <>
          <YourProfile onClose={handleCloseProfile} />
        </>
      )}
      {/* Your dashboard content goes here */}
    </div>
  );
};

export default Dashboard;
