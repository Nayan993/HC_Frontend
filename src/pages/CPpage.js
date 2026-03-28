import React, { useState } from 'react';
import SecondaryDashboardNavbar from '../components/SecondaryDashboardNavbar';
import YourProfile from '../components/YourProfile'; // 
import SecondaryDashboardFooter from '../components/SecondaryDashboardFooter';
import CPResources from '../components/CPResources';
const CPPage = () => {
  const [showProfile, setShowProfile] = useState(false);

  const handleOpenProfile = () => setShowProfile(true);
  const handleCloseProfile = () => setShowProfile(false);

  return (
    <div>
      <SecondaryDashboardNavbar onProfileClick={handleOpenProfile} />
      <CPResources/>
      <SecondaryDashboardFooter/>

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

export default CPPage;
