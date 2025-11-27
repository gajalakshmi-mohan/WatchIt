import { toast } from "react-toastify";
import "./page.css";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function RegisterPage() {
  const route = useNavigate();

  const initialStateError = {
    name: { required: false },
    email: { required: false },
    phone: { required: false },
    password: { required: false },
  };
  const [errors, setErrors] = useState(initialStateError);

  const handleSubmit = async (event) => {
    event.preventDefault();
    console.log(event);
    let errors = initialStateError;
    let hasError = false;

    if (inputs.name === "") {
      errors.name.required = true;
      hasError = true;
    }
    if (inputs.email === "") {
      errors.email.required = true;
      hasError = true;
    }
    if (inputs.phone === "") {
      errors.phone.required = true;
      hasError = true;
    }
    if (inputs.password === "") {
      errors.password.required = true;
      hasError = true;
    }
    if (!hasError) {
      setLoading(true);
      const response = await fetch("http://localhost:5000/register", {
        method: "POST",
        body: JSON.stringify(inputs),
        headers: {
          "content-type": "application/json",
        },
      });
      setLoading(false);
      const data = await response.json();
      if (response.status === 201) {
        console.log({ data });
        setInputs(initialInput);
        toast("User registration successfull", { autoClose: 1000 });
        route("/login");
      } else if (response.status === 400) {
        console.error({ data });
        toast.error(data.message);
      }
    }

    setErrors(errors);
  };

  const initialInput = {
    name: "",
    email: "",
    phone: "",
    password: "",
  };
  const [inputs, setInputs] = useState(initialInput);

  const handleInputs = (event) => {
    setInputs({ ...inputs, [event.target.id]: event.target.value });
  };

  const [loading, setLoading] = useState(false);

  return (
    <div class="container">
      <h2>Sign-up in WatchIt</h2>

      <form autoComplete="off" id="registerForm" onSubmit={handleSubmit}>
        <div class="form-group">
          <label>Name</label>
          <input
            type="text"
            id="name"
            onChange={handleInputs}
            placeholder="Enter your name"
            // required
          />
          {errors.name.required ? (
            <span class="errormsg">**Name Required**</span>
          ) : null}
        </div>

        <div class="form-group">
          <label>Email</label>
          <input
            type="text"
            id="email"
            onChange={handleInputs}
            placeholder="Enter your email"
            // required
          />
          {errors.email.required ? (
            <span class="errormsg">**Email Required**</span>
          ) : null}
        </div>
        <div class="form-group">
          <label>Phone</label>
          <input
            type="phone number"
            id="phone"
            onChange={handleInputs}
            placeholder="Enter your phone number"
            // required
          />
          {errors.phone.required ? (
            <span class="errormsg">**Phone number Required**</span>
          ) : null}
        </div>

        <div class="form-group">
          <label>Password</label>
          <input
            type="password"
            id="password"
            onChange={handleInputs}
            placeholder="Enter your password"
            // required
          />
          {errors.password.required ? (
            <span class="errormsg">**Password Required**</span>
          ) : null}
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

        <button type="submit">Register</button>
      </form>
      <div>
        <p class="message" id="message">
          Already signed up <Link to="/login">Go to login page</Link>
        </p>
      </div>
    </div>
  );
}
export default RegisterPage;
