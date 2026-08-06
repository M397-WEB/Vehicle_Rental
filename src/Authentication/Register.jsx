import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc, Timestamp } from "firebase/firestore";
import { useEffect, useState } from "react";
import { auth, db } from "../Firebase";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import PageLoader from "../components/PageLoader";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [contact, setContact] = useState("");
  const [load, setLoad] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoad(false);
    }, 700);

    return () => clearTimeout(timer);
  }, []);


  const handleRegister = async (e) => {
    e.preventDefault();
    setLoad(true);
    if (name === "" || email === "" || password === "" || contact === "") {
      setLoad(false);
      toast.error("All Fields are mandatory", {
        position: "top-center",
      });
    } else if (password.length < 6) {
      setLoad(false);
      toast.error("Password should contain at least 6 characters");
    } else {
      try {
        const userCredentials = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredentials.user;

        const newUser = {
          name,
          email,
          contact,
          uid: user.uid,
          userType: "user",
          status: "active",
          created_at: Timestamp.now(),
        };

        const userRef = doc(db, "users", user.uid);
        await setDoc(userRef, newUser);


        toast.success("User registered successfully", {
          position: "top-center",
        });
        setLoad(false);
        setTimeout(() => {
          navigate("/login");
        }, 1000);
      } catch (error) {
        if (error.code === "auth/email-already-in-use") {
          setLoad(false);
          toast.error("Email already exists", {
            position: "top-center",
          });

        } else {
          setLoad(false);
          toast.error("Something went wrong!!!", {
            position: "top-center",
          });
          console.log("Error details:", error);
        }
      }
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
              <strong>Register</strong>
            </h1>
            <div className="custom-breadcrumbs">
              <a href="index.html">Home</a> <span className="mx-2">/</span>{" "}
              <strong>Register</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <div className="site-section bg-light" id="contact-section">
  <div className="container">
    {/* Heading */}
    

    {/* Center Form */}
    <div className="row justify-content-center">
      <div className="col-lg-10 col-md-10 col-12 p-5" style={{boxShadow:"5px 5px 5px 5px gray"}}>
        <div className="login-icon">
                    <i className="bi bi-person-circle"></i>
                  </div>
        <div>
        <h2 className="text-center mt-3 mb-5">Register now</h2>
        
      </div>
        <form action="#" method="post" onSubmit={handleRegister}>
          {/* Name */}
          <div className="form-group row">
            <div className="col-md-6 mb-4 mb-md-0">
              <input
                type="text"
                className="form-control"
                placeholder=" Name"
                value={name}
                          onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="col-md-6">
              <input
                type="email"
                className="form-control"
                placeholder="email"
                value={email}
                          onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

       <div className="form-group row">
            <div className="col-md-6 mb-4 mb-md-0">
              <input
                type="password"
                className="form-control"
                placeholder="Password"
                value={password}
                          onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <div className="col-md-6">
              <input
                type="number"
                className="form-control"
                placeholder="Contact"
                value={contact}
                          onChange={(e) => setContact(e.target.value)}
              />
            </div>
          </div>
           
         
          


          {/* Button */}
          <div className="form-group row mt-4">
            <div className="col-12 text-center">
              <button
                type="submit"
                className="btn btn-primary px-5 py-3"
              >
                Register
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  </div>
</div>
        </>
    )
}