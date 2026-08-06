import { getAuth, signOut } from "firebase/auth";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function AdminHeader() {

  const auth = getAuth();
  const nav = useNavigate();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      toast.success("LOGOUT SUCCESSFULLY")
      setTimeout(() => {
        nav('/');
      }, 500);
    } catch (error) {
      console.log("Error signing out: ", error);
    }
  };
  return (
    <>
      <header className="site-navbar site-navbar-target" role="banner">
        <div className="container">
          <div className="row align-items-center position-relative">
            <div className="col-3">
              <div className="site-logo">
                <a href="index.html">
                  <strong>RENT4U</strong>
                </a>
              </div>
            </div>

            <div className="col-9 text-right">
              <span className="d-inline-block d-lg-none">
                <a href="#" className="site-menu-toggle js-menu-toggle py-5">
                  <span className="icon-menu h3 text-black" />
                </a>
              </span>

              <nav
                className="site-navigation text-right ml-auto d-none d-lg-block"
                role="navigation"
              >
                <ul className="site-menu main-menu js-clone-nav ml-auto">

                  <li className="active">
                    <Link to="/admin" className="nav-link">
                      Dashboard
                    </Link>
                  </li>



                  {/* Category Dropdown */}
                  <li className="has-children">
                    <a href="#" className="nav-link">
                      Category
                    </a>

                    <ul className="dropdown">
                      <li>
                        <Link to="/admin/addcategory">
                          Add Category
                        </Link>
                      </li>

                      <li>
                        <Link to="/admin/managecategory">
                          Manage Category
                        </Link>
                      </li>
                    </ul>
                  </li>




                  {/* Vehicles Dropdown */}
                  <li className="has-children">
                    <a href="#" className="nav-link">
                      Vehicles
                    </a>

                    <ul className="dropdown">
                      <li>
                        <Link to="/admin/addvehicles">
                          Add Vehicles
                        </Link>
                      </li>

                      <li>
                        <Link to="/admin/managevehicles">
                          Manage Vehicles
                        </Link>
                      </li>


                    </ul>
                  </li>
                  <li>
                    <Link to="/admin/managebookings" className="nav-link">
                      Manage Bookings
                    </Link>
                  </li>
                  <li>
                    <Link to="/admin/manageenquiry" className="nav-link">
                      Manage Enquiries
                    </Link>
                  </li>


                  {/* Right Side */}
                  <li className="ml-3">
                    <button
                      onClick={handleLogout}
                      className="btn btn-danger btn-sm"
                      style={{
                        marginTop: "8px",
                        padding: "5px 12px",
                        fontSize: "14px",
                        borderRadius: "5px"
                      }}
                    >
                      Logout
                    </button>
                  </li>

                </ul>
              </nav>
            </div>
          </div>
        </div>
      </header>



    </>
  )
}