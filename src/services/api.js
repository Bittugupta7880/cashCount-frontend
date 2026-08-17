const API_URL = import.meta.env.VITE_API_URL;

// =========================================
// COMMON API REQUEST
// =========================================

const apiRequest = async (
  endpoint,
  options = {}
) => {

  const token = localStorage.getItem("token");

  const headers = {
    ...options.headers,
  };

  // Don't add Content-Type for FormData
  if (!(options.body instanceof FormData)) {
    headers["Content-Type"] = "application/json";
  }

  // Add JWT token
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(
    `${API_URL}${endpoint}`,
    {
      ...options,
      headers,
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.message || "Something went wrong"
    );
  }

  return data;
};


// =========================================
// AUTH APIs
// =========================================

// Register
export const registerUser = async (userData) => {

  return apiRequest(
    "/auth/register",
    {
      method: "POST",

      body: JSON.stringify(userData),
    }
  );
};


// Login
export const loginUser = async (
  email,
  password
) => {

  const data = await apiRequest(
    "/auth/login",
    {
      method: "POST",

      body: JSON.stringify({
        email,
        password,
      }),
    }
  );

  // Save JWT
  if (data.token) {
    localStorage.setItem(
      "token",
      data.token
    );
  }

  return data;
};


// Logout
export const logoutUser = () => {

  localStorage.removeItem("token");

  localStorage.removeItem(
    "userProfile"
  );
};


// =========================================
// PROFILE APIs
// =========================================

// Get profile
export const getProfile = async () => {

  return apiRequest(
    "/profile",
    {
      method: "GET",
    }
  );
};


// Update profile
export const updateProfile = async (
  profileData
) => {

  return apiRequest(
    "/profile",
    {
      method: "PUT",

      body: JSON.stringify(
        profileData
      ),
    }
  );
};


// Upload profile photo
export const uploadProfilePhoto = async (
  file
) => {

  const formData = new FormData();

  formData.append(
    "profileImage",
    file
  );

  return apiRequest(
    "/profile/photo",
    {
      method: "POST",

      body: formData,
    }
  );
};


// =========================================
// HISTORY APIs
// =========================================

// Save history
export const saveHistory = async (
  historyData
) => {

  return apiRequest(
    "/history",
    {
      method: "POST",

      body: JSON.stringify(
        historyData
      ),
    }
  );
};


// Get history
export const getHistory = async () => {

  return apiRequest(
    "/history",
    {
      method: "GET",
    }
  );
};


// Delete history
export const deleteHistory = async (
  historyId
) => {

  return apiRequest(
    `/history/${historyId}`,
    {
      method: "DELETE",
    }
  );
};