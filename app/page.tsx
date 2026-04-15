"use client";

import "bootstrap/dist/css/bootstrap.min.css";

export default function Home() {
  return (
    <div
      className="d-flex align-items-center justify-content-center vh-100"
      style={{
        background: "linear-gradient(to right, #6a11cb, #2575fc)",
      }}
    >
      <div className="bg-white p-4 rounded shadow" style={{ width: "320px" }}>
        <h4 className="text-center mb-3">Login</h4>

        <form>
          {/* Username */}
          <div className="mb-2">
            <input
              type="text"
              className="form-control"
              placeholder="Username"
              required
            />
          </div>

          {/* Email */}
          <div className="mb-2">
            <input
              type="email"
              className="form-control"
              placeholder="Email"
              required
            />
          </div>

          {/* Password */}
          <div className="mb-3">
            <input
              type="password"
              className="form-control"
              placeholder="Password"
              required
            />
          </div>

          <button className="btn btn-primary w-100">Login</button>
        </form>
      </div>
    </div>
  );
}

