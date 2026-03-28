import React, { useState } from 'react';
import SecondaryDashboardNavbar from '../components/SecondaryDashboardNavbar';
import YourProfile from '../components/YourProfile'; // 
import SecondaryDashboardFooter from '../components/SecondaryDashboardFooter';
import AndroidResources from '../components/AndroidResources';
const Android = () => {
  const [showProfile, setShowProfile] = useState(false);

  const handleOpenProfile = () => setShowProfile(true);
  const handleCloseProfile = () => setShowProfile(false);

  return (
    <div>
      <SecondaryDashboardNavbar onProfileClick={handleOpenProfile} />
      <AndroidResources/>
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

export default Android;
