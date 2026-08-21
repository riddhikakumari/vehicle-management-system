import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Car, Lock, Mail, LogIn } from "lucide-react";

import { useAuth } from "../context/AuthContext";

function Login() {

  const navigate = useNavigate();

  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");

  const [loading, setLoading] = useState(false);


  const handleSubmit = async (e) => {

    e.preventDefault();

    setError("");

    setLoading(true);


    const result = await login(
      email,
      password
    );


    if (!result.success) {

      setError(result.message);

      setLoading(false);

      return;
    }


    // Redirect according to role

    if (result.user.role === "admin") {

      navigate("/");

    } else {

      navigate("/user");

    }


    setLoading(false);

  };


  return (

    <div className="login-page">

      <div className="login-card">


        {/* LOGO */}

        <div className="login-logo">

          <Car size={32} />

        </div>


        <h1>
          Vehicle Management System
        </h1>

        <p className="login-subtitle">
          Sign in to continue
        </p>


        {/* ERROR */}

        {error && (

          <div className="login-error">

            {error}

          </div>

        )}


        <form onSubmit={handleSubmit}>


          {/* EMAIL */}

          <div className="login-field">

            <label>
              Email
            </label>

            <div className="login-input-wrapper">

              <Mail size={18} />

              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
                required
              />

            </div>

          </div>


          {/* PASSWORD */}

          <div className="login-field">

            <label>
              Password
            </label>

            <div className="login-input-wrapper">

              <Lock size={18} />

              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) =>
                  setPassword(e.target.value)
                }
                required
              />

            </div>

          </div>


          {/* LOGIN BUTTON */}

          <button
            type="submit"
            className="login-button"
            disabled={loading}
          >

            <LogIn size={18} />

            {loading
              ? "Signing in..."
              : "Sign In"
            }

          </button>


        </form>


        {/* TEMPORARY DEVELOPMENT INFORMATION */}

        <div className="login-demo">

          <strong>
            Demo Accounts
          </strong>

          <p>
            Admin: admin@gmail.com / admin123
          </p>

          <p>
            User: user@gmail.com / user123
          </p>

        </div>


      </div>

    </div>

  );

}


export default Login;