import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

function LoginPage() {
  const route = useNavigate();
  useEffect(() => {
    const userToken = localStorage.getItem("userToken");
    if (userToken) {
      route("/");
    }
  }, []);

  const initialStateError = {
    email: { required: false },
    password: { required: false },
  };
  const [errors, setErrors] = useState(initialStateError);

  const handleSubmit = async (event) => {
    event.preventDefault();
    let errors = initialStateError;
    let hasError = false;

    if (inputs.email === "") {
      errors.email.required = true;
      hasError = true;
    }

    if (inputs.password === "") {
      errors.password.required = true;
      hasError = true;
    }

    if (!hasError) {
      setLoading(true);
      const response = await fetch("http://localhost:5000/login", {
        method: "POST",
        body: JSON.stringify(inputs),
        headers: {
          "content-type": "application/json",
        },
      });
      setLoading(false);
      const data = await response.json();
      if (response.status === 200) {
        console.log({ data });
        setInputs(initialInput);
        console.log(data.message);
        localStorage.setItem("userToken", data.message);
        toast("Login Successful", {
          autoClose: 1000,
        });
        route("/");
      } else if (response.status === 400) {
        console.error({ data });
        toast.error(data.message);
      }
    }

    setErrors(errors);
  };
  const initialInput = {
    email: "",
    password: "",
  };
  const [inputs, setInputs] = useState(initialInput);

  const handleInputs = (event) => {
    setInputs({ ...inputs, [event.target.id]: event.target.value });
  };

  const [loading, setLoading] = useState(false);

  return (
    <div class="container">
      <h2>Login</h2>

      <form autoComplete="off" id="loginForm" onSubmit={handleSubmit}>
        <div class="form-group">
          <label>Email</label>
          <input
            type="email"
            id="email"
            onChange={handleInputs}
            placeholder="Enter email"
            required
          />
          {errors.email.required ? (
            <span class="errormsg">**Email Required**</span>
          ) : null}
        </div>

        <div class="form-group">
          <label>Password</label>
          <input
            type="password"
            id="password"
            onChange={handleInputs}
            placeholder="Enter password"
            required
          />
          {errors.password.required ? (
            <span class="errormsg">**Password Required**</span>
          ) : null}
        </div>
        <div>
          <p class="message" id="message">
            Don't have an account? <Link to="/register">Sign up</Link> here
          </p>
        </div>
        {loading ? (
          <div id="overlay" aria-hidden="false">
            <div
              class="spinner"
              role="status"
              aria-label="Loading content"
            ></div>
          </div>
        ) : null}

        <button type="submit">Login</button>
      </form>
    </div>
  );
}
export default LoginPage;
