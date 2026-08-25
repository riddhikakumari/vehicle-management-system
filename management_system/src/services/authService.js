// =========================================================
// AUTH SERVICE
// JWT AUTHENTICATION
// =========================================================

const API_URL =
  "http://localhost:5000/api/auth";


// =========================================================
// STORAGE KEYS
// =========================================================

const TOKEN_KEY =
  "vehicle_auth_token";

const USER_KEY =
  "vehicle_auth_user";


// =========================================================
// LOGIN
// =========================================================

export const loginUser = async (
  email,
  password
) => {

  try {

    const response =
      await fetch(
        `${API_URL}/login`,
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json"
          },

          body: JSON.stringify({
            email,
            password
          })

        }
      );


    const data =
      await response.json();


    console.log(
      "LOGIN STATUS:",
      response.status
    );

    console.log(
      "LOGIN RESPONSE:",
      data
    );


    if (!response.ok) {

      return {

        success: false,

        message:
          data.message ||
          "Login failed."

      };

    }


    // =======================================================
    // SAVE JWT TOKEN
    // =======================================================

    if (data.token) {

  localStorage.setItem(
    TOKEN_KEY,
    data.token
  );

  localStorage.setItem(
    USER_KEY,
    JSON.stringify(data.user)
  );

  console.log(
    "AUTH TOKEN SAVED:",
    localStorage.getItem(TOKEN_KEY)
  );

  console.log(
    "USER SAVED:",
    localStorage.getItem(USER_KEY)
  );

} else {

  console.error(
    "LOGIN SUCCESS BUT NO TOKEN RECEIVED:",
    data
  );

}



    // =======================================================
    // SAVE USER
    // =======================================================

    if (data.user) {

      localStorage.setItem(
        USER_KEY,
        JSON.stringify(
          data.user
        )
      );

    }


    return data;

  }

  catch (error) {

    console.error(
      "Login error:",
      error
    );


    return {

      success: false,

      message:
        "Unable to connect to backend."

    };

  }

};


// =========================================================
// GET AUTH TOKEN
// =========================================================

export const getAuthToken = () => {

  const token =
    localStorage.getItem(
      TOKEN_KEY
    );


  console.log(
    "AUTH TOKEN EXISTS:",
    Boolean(token)
  );


  return token;

};


// =========================================================
// GET CURRENT USER
// =========================================================

export const getCurrentUser = () => {

  try {

    const user =
      localStorage.getItem(
        USER_KEY
      );


    if (!user) {

      return null;

    }


    return JSON.parse(
      user
    );

  }

  catch (error) {

    console.error(
      "Error reading current user:",
      error
    );


    return null;

  }

};


// =========================================================
// LOGOUT
// =========================================================

export const logoutUser = () => {

  localStorage.removeItem(
    TOKEN_KEY
  );

  localStorage.removeItem(
    USER_KEY
  );


  console.log(
    "USER LOGGED OUT"
  );

};


// =========================================================
// CHECK AUTHENTICATION
// =========================================================

export const isAuthenticated = () => {

  return Boolean(
    getAuthToken()
  );

};