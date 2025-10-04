import { useEffect, useState } from "react";

import "./Profile.css"

function Profile({ token }) {
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await fetch("http://localhost:3000/auth/profile", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });

        const response = await res.json();

        if (res.ok) {
          setProfile(response);
        } else {
          setError(response.error || "Failed to fetch profile");
        }
      } catch (err) {
        setError("Something went wrong");
      }
    };

    if (token) {
      fetchProfile();
    }
  }, [token]);

  if (!token) {
    return <p>Please log in to view your profile.</p>;
  }

  return (
    <div className="profile-container">
      <h1>Profile</h1>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {profile ? (
        <div>
          <p><strong>Name:</strong> {profile.name}</p>
          <p><strong>Email:</strong> {profile.email}</p>
          {/* Add more fields if needed */}
        </div>
      ) : (
        !error && <p>Loading profile...</p>
      )}
    </div>
  );
}

export default Profile;
