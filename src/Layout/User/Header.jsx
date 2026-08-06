
{/* export default function Header(){
    return(
        <>
        
        <header className="site-navbar site-navbar-target" role="banner">
  <div className="container">
    <div className="row align-items-center position-relative">
      <div className="col-3">
        <div className="site-logo">
          <a href="index.html">
            <strong>CarRental</strong>
          </a>
        </div>
      </div>
      <div className="col-9  text-right">
        <span className="d-inline-block d-lg-none">
          <a href="#" className=" site-menu-toggle js-menu-toggle py-5 ">
            <span className="icon-menu h3 text-black" />
          </a>
        </span>
        <nav
          className="site-navigation text-right ml-auto d-none d-lg-block"
          role="navigation"
        >
          <ul className="site-menu main-menu js-clone-nav ml-auto ">
            <li className="active">
            
              <Link to={"/"} className="nav-link">Home</Link>
            </li>
          
            
            
            <li>
           
              <Link to={"/about"}   className="nav-link">About</Link>
            </li>
            <li>
            
              <Link to={"/contact"}   className="nav-link">Contact</Link>
            </li>
 <li>
           
              <Link to={"/viewcategories"}   className="nav-link">ViewCategories</Link>
            </li>
  <li>
                      <Link to= {"/register"}>
                        <button className="btn btn-primary w-85">Register</button>
                      </Link>
                    </li>


                    <li>
                      <Link to={"/login"} >
                        <button className="btn btn-success w-85">Login</button>
                      </Link>
                    </li>

<li>
                      <Link to={"/adminlogin"} >
                        <button className="btn btn-info">
                          <i className="bi bi-person-fill"></i>

                        
                        </button>
                      </Link>
                    </li>
             
          </ul>
        </nav>
      </div>
    </div>
  </div>
</header>

        </>
    )
}*/}


import { Link, useNavigate } from "react-router-dom";
import { getAuth, onAuthStateChanged, signOut } from "firebase/auth";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function Header() {
  const auth = getAuth();
  const navigate = useNavigate();

  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    return () => unsubscribe();
  }, [auth]);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      toast.success("Logout Successfully");
      navigate("/");
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <>
      <header className="site-navbar site-navbar-target" role="banner">
        <div className="container">
          <div className="row align-items-center position-relative">
            <div className="col-3">
              <div className="site-logo">
                <Link to="/">
                  <strong>RENT4U</strong>
                </Link>
              </div>
            </div>

            <div className="col-9 text-right">
              <span className="d-inline-block d-lg-none">
                <a href="#" className="site-menu-toggle js-menu-toggle py-5">
                  <span className="icon-menu h3 text-black"></span>
                </a>
              </span>

              <nav
                className="site-navigation text-right ml-auto d-none d-lg-block"
                role="navigation"
              >
                <ul className="site-menu main-menu js-clone-nav ml-auto">

                  <li>
                    <Link to="/" className="nav-link">
                      Home
                    </Link>
                  </li>

                  <li>
                    <Link to="/about" className="nav-link">
                      About
                    </Link>
                  </li>

                  <li>
                    <Link to="/contact" className="nav-link">
                      Contact
                    </Link>
                  </li>
                  <li>
                    <Link to="/viewcategories" className="nav-link">
                      View Categories
                    </Link>
                  </li>
                 

                  {user ? (
                    <>
                    <li>
                    <Link to="/my-bookings" className="nav-link">
                      My Bookings
                    </Link>
                  </li>
                      <li>
                        <button
                          className="btn btn-danger btn-sm mt-2"
                          onClick={handleLogout}
                        >
                          Logout
                        </button>
                      </li>
                    </>
                  ) : (
                    <>
                       <li>
                    <Link to="/register">
                      <button className="btn btn-primary">
                        Register
                      </button>
                    </Link>
                  </li>

                  <li>
                    <Link to="/adminlogin">
                      <button className="btn btn-info">
                        <i className="bi bi-person-fill"></i>
                      </button>
                    </Link>
                  </li>

                      <li>
                        <Link to="/login">
                          <button className="btn btn-success">
                            Login
                          </button>
                        </Link>
                      </li>

                    </>
                  )}


                </ul>
              </nav>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}