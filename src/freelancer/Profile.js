import React, { useState } from 'react';

const Profile = () => {
  const [profile, setProfile] = useState({
    name: "",
    bio: "",
    skills: ""
  });

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  return (
    <div>
      <h2>My Profile</h2>
      <input name="name" placeholder="Name" value={profile.name} onChange={handleChange} />
      <input name="bio" placeholder="Bio" value={profile.bio} onChange={handleChange} />
      <input name="skills" placeholder="Skills" value={profile.skills} onChange={handleChange} />
      <button>Save Profile</button>
    </div>
  );
};

export default Profile;
