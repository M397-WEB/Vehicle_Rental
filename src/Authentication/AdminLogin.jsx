import { signInWithEmailAndPassword, signOut } from "firebase/auth";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth, db } from "../Firebase";
import { doc, getDoc } from "firebase/firestore";
import { toast } from "react-toastify";
import PageLoader from "../components/PageLoader";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [load, setLoad] = useState(true);
  const nav = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoad(false);
    }, 700);

    return () => clearTimeout(timer);
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoad(true);

    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );
      const user = userCredential.user;

      const userDocRef = doc(db, "users", user.uid);
      const userDoc = await getDoc(userDocRef);

      if (userDoc.exists()) {
        const userData = userDoc.data();

        if (userData.userType === "admin") {
          toast.success("Login Successful", {
            position: "top-center",
          });
          setTimeout(() => {
            nav("/admin");
          }, 500);
          return;
        }

        await signOut(auth);
        toast.error("Access Denied: Not an Admin", {
          position: "top-center",
        });
        setLoad(false);
        return;
      }

      toast.error("User data not found", {
        position: "top-center",
      });
      setLoad(false);
    } catch (error) {
      setLoad(false);
      toast.error("Invalid Credentials", {
        position: "top-center",
      });
      console.log(error);
    }
  };

  if (load) {
    return <PageLoader size={80} />;
  }

  return (
    <>
      <div
        className="hero inner-page"
        style={{ backgroundImage: 'url("images/hero_1_a.jpg")' }}
      >
        <div className="container">
          <div className="row align-items-end ">
            <div className="col-lg-5">
              <div className="intro">
                <h1>
                  <strong>Admin Login</strong>
                </h1>
                <div className="custom-breadcrumbs">
                  <a href="index.html">Home</a> <span className="mx-2">/</span>{" "}
                  <strong>Admin Login</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="site-section admin-login-section py-5">
        <div className="container">

          <div className="row justify-content-center">

            <div className="col-lg-5 col-md-7 p-5" style={{boxShadow:"5px 5px  5px 5px gray"}}>

              <div className="admin-login-card">

                <div className="text-center mb-4">

                  <div className="admin-icon">
                    <i className="bi bi-shield-lock-fill"></i>
                  </div>

                  <h2 className="fw-bold mt-3">
                    Admin Login
                  </h2>

                  <p className="text-muted">
                    Sign in to access the Admin Dashboard
                  </p>

                </div>

                <form onSubmit={handleLogin}>

                  <div className="mb-4">

                    <label className="form-label fw-semibold">
                      Email Address
                    </label>

                    <div className="input-group">

                      <span className="input-group-text">
                        <i className="bi bi-envelope-fill"></i>
                      </span>

                      <input
                        type="email"
                        className="form-control"
                        placeholder="Enter Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />

                    </div>

                  </div>

                  <div className="mb-4">

                    <label className="form-label fw-semibold">
                      Password
                    </label>

                    <div className="input-group">

                      <span className="input-group-text">
                        <i className="bi bi-lock-fill"></i>
                      </span>

                      <input
                        type={showPassword ? "text" : "password"}
                        className="form-control"
                        placeholder="Enter Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                      />

                      <button
                        type="button"
                        className="btn btn-light border"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        <i
                          className={
                            showPassword
                              ? "bi bi-eye-slash-fill"
                              : "bi bi-eye-fill"
                          }
                        ></i>
                      </button>

                    </div>

                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary w-100 py-3 mb-5"
                  >
                    <i className="bi bi-box-arrow-in-right me-2"></i>
                    Login
                  </button>

                </form>

              </div>

            </div>

          </div>

        </div>
      </div>
    </>
  );
}

