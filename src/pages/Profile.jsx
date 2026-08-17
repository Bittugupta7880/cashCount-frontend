import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  getProfile,
  updateProfile,
  logoutUser,
} from "../services/api";


function Profile() {

  const navigate = useNavigate();


  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
    country: "India",
  });


  const [loading, setLoading] = useState(true);

  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");


  // =================================
  // CHECK LOGIN + LOAD PROFILE
  // =================================

  useEffect(() => {

    const token =
      localStorage.getItem("token");


    // User is not logged in
    if (!token) {

      setLoading(false);

      return;

    }


    const loadProfile = async () => {

      try {

        const data =
          await getProfile();


        setProfile({

          name:
            data.user.name || "",

          email:
            data.user.email || "",

          phone:
            data.user.phone || "",

          country:
            data.user.country || "India",

        });

      } catch (error) {

        console.error(error);


        // Token may be expired
        localStorage.removeItem("token");


        setError(
          "Your session has expired. Please login again."
        );

      } finally {

        setLoading(false);

      }

    };


    loadProfile();

  }, []);


  // =================================
  // CHANGE PROFILE
  // =================================

  const handleChange = (e) => {

    const {
      name,
      value,
    } = e.target;


    setProfile((previous) => ({

      ...previous,

      [name]: value,

    }));

  };


  // =================================
  // SAVE PROFILE
  // =================================

  const handleSave = async (e) => {

    e.preventDefault();


    try {

      setSaving(true);


      const data =
        await updateProfile({

          name:
            profile.name,

          phone:
            profile.phone,

          country:
            profile.country,

        });


      setProfile((previous) => ({

        ...previous,

        name:
          data.user.name || "",

        phone:
          data.user.phone || "",

        country:
          data.user.country || "India",

      }));


      alert(
        "Profile updated successfully!"
      );


    } catch (error) {

      console.error(error);


      alert(
        error.message ||
        "Unable to update profile"
      );

    } finally {

      setSaving(false);

    }

  };


  // =================================
  // LOGOUT
  // =================================

  const handleLogout = () => {

    logoutUser();


    navigate(
      "/login",
      {
        replace: true,
      }
    );

  };


  // =================================
  // LOADING
  // =================================

  if (loading) {

    return (

      <div className="profile-page">

        <div className="profile-loading">

          <i className="bi bi-arrow-repeat"></i>

          <p>
            Loading profile...
          </p>

        </div>

      </div>

    );

  }


  // =================================
  // NOT LOGGED IN
  // =================================

  if (!localStorage.getItem("token")) {

    return (

      <div className="profile-page">

        <div className="profile-header">

          <div>

            <span className="profile-label">
              ACCOUNT
            </span>

            <h2>
              Welcome
            </h2>

            <p>
              Login to manage your account
              and view your history.
            </p>

          </div>

        </div>


        <section className="profile-card auth-card">

          <div className="auth-icon">

            <i className="bi bi-person-circle"></i>

          </div>


          <h3>
            Login to your account
          </h3>


          <p>
            Login to view your profile
            and previous history.
          </p>


          <div className="auth-buttons">

            <button
              type="button"
              className="login-button"
              onClick={() =>
                navigate("/login")
              }
            >

              <i className="bi bi-box-arrow-in-right"></i>

              Login

            </button>


            <button
              type="button"
              className="register-button"
              onClick={() =>
                navigate("/register")
              }
            >

              <i className="bi bi-person-plus"></i>

              Register

            </button>

          </div>

        </section>

      </div>

    );

  }


  // =================================
  // ERROR
  // =================================

  if (error) {

    return (

      <div className="profile-page">

        <div className="profile-loading">

          <i className="bi bi-exclamation-circle"></i>

          <p>
            {error}
          </p>


          <button
            type="button"
            className="login-button"
            onClick={() =>
              navigate("/login")
            }
          >

            Login Again

          </button>

        </div>

      </div>

    );

  }


  // =================================
  // LOGGED-IN PROFILE
  // =================================

  return (

    <div className="profile-page">


      {/* =================================
          PROFILE HEADER
      ================================= */}

      <div className="profile-header">

        <div>

          <span className="profile-label">
            ACCOUNT
          </span>

          <h2>
            My Profile
          </h2>

          <p>
            Manage your account information.
          </p>

        </div>


        {/* LOGOUT */}

        <div className="profile-auth-actions">

          <button
            type="button"
            className="logout-button"
            onClick={handleLogout}
          >

            <i className="bi bi-box-arrow-right"></i>

            Logout

          </button>

        </div>

      </div>


      {/* =================================
          PROFILE CARD
      ================================= */}

      <section className="profile-card">

        <form onSubmit={handleSave}>

          <div className="profile-form-grid">


            {/* NAME */}

            <div className="profile-field">

              <label>
                Full Name
              </label>

              <input
                type="text"
                name="name"
                value={profile.name}
                onChange={handleChange}
                placeholder="Enter your name"
                required
              />

            </div>


            {/* EMAIL */}

            <div className="profile-field">

              <label>
                Email Address
              </label>

              <input
                type="email"
                value={profile.email}
                disabled
              />

              <small>
                Email cannot be changed.
              </small>

            </div>


            {/* PHONE */}

            <div className="profile-field">

              <label>
                Phone Number
              </label>

              <input
                type="tel"
                name="phone"
                value={profile.phone}
                onChange={handleChange}
                placeholder="Enter phone number"
              />

            </div>


            {/* COUNTRY */}

            <div className="profile-field">

              <label>
                Country
              </label>

              <select
                name="country"
                value={profile.country}
                onChange={handleChange}
              >

                <option value="India">
                  India
                </option>

                <option value="United States">
                  United States
                </option>

                <option value="United Kingdom">
                  United Kingdom
                </option>

                <option value="Canada">
                  Canada
                </option>

                <option value="Australia">
                  Australia
                </option>

                <option value="Japan">
                  Japan
                </option>

              </select>

            </div>

          </div>


          {/* =================================
              SAVE
          ================================= */}

          <div className="profile-actions">

            <button
              type="submit"
              className="save-profile-button"
              disabled={saving}
            >

              <i className="bi bi-check-lg"></i>

              {saving
                ? "Saving..."
                : "Save Changes"
              }

            </button>

          </div>

        </form>

      </section>

    </div>

  );

}


export default Profile;