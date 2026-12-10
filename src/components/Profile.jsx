import { useState } from "react";

const Profile = () => {
  const [profile, setProfile] = useState({
    name: "",
    age: ""
  });

  const handleNameChange = (e) => {
    const { name, value } = e.target;

    setProfile((prevProfile) => {
      return {
        ...prevProfile,
        [name]: value
      };
    });
  };

  const handleAgeChange = (e) =>
    setProfile({ ...profile, age: e.target.value });

  return (
    <div>
      <h2>User Profile</h2>

      <div>
        Name:{" "}
        <input
          type="text"
          name="name"
          value={profile.name}
          onChange={handleNameChange}
        />
      </div>

      <div>
        <label>
          Age:
          <input
            type="number"
            name="age"
            value={profile.age}
            onChange={handleAgeChange}
          />
        </label>
      </div>

      <h3>Profile Details</h3>
      <p>Name: {profile.name}</p>
      <p>Age: {profile.age}</p>
    </div>
  );
};

export default Profile;
