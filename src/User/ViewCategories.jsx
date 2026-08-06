

import { collection, onSnapshot } from "firebase/firestore";
import { useEffect, useState } from "react";
import { db } from "../Firebase";
import { Link } from "react-router-dom";
import { ClipLoader } from "react-spinners";

export default function ViewCategories() {
  const [data, setData] = useState([]);
  const [load, setLoad] = useState(true);

  useEffect(() => {
    const categoryRef = collection(db, "Categories");

    const unsubscribe = onSnapshot(categoryRef, (snapshot) => {
      const categories = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setData(categories);

      // Show loader for 2 seconds
      setTimeout(() => {
        setLoad(false);
      }, 2000);
    });

    return () => unsubscribe();
  }, []);

  if (load) {
    return (
      <div
        style={{
          height: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          background: "#fff",
        }}
      >
        <ClipLoader
          loading={load}
          size={80}
          color="#0d6efd"
        />
      </div>
    );
  }

  return (
    <>
      {/* Hero Section */}
      <div
        className="hero inner-page"
        style={{ backgroundImage: 'url("images/hero_1_a.jpg")' }}
      >
        <div className="container">
          <div className="row align-items-end">
            <div className="col-lg-5">
              <div className="intro">
                <h1>
                  <strong>View Categories</strong>
                </h1>

                <div className="custom-breadcrumbs">
                  <Link to="/">Home</Link>
                  <span className="mx-2">/</span>
                  <strong>View Categories</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="site-section bg-light py-5">
        <div className="container">

          <div className="row mb-4">
            <div className="col-lg-12 text-center">
              <h2 className="section-heading">
                <strong>Vehicle Categories</strong>
              </h2>

              <p className="text-muted">
                Select your preferred vehicle category.
              </p>
            </div>
          </div>

          <div className="row">
            {data.map((el) => (
              <div className="col-md-6 col-lg-4 mb-4" key={el.id}>
                <div
                  className="card shadow-sm border-0 h-100"
                  style={{
                    borderRadius: "15px",
                    overflow: "hidden",
                  }}
                >
                  <img
                    src={el.poster}
                    alt={el.categoryName}
                    className="card-img-top"
                    style={{
                      height: "230px",
                      objectFit: "cover",
                    }}
                  />

                  <div className="card-body d-flex flex-column">
                    <h4 className="card-title text-center fw-bold">
                      {el.categoryName}
                    </h4>

                    <p
                      className="card-text text-muted"
                      style={{
                        minHeight: "70px",
                      }}
                    >
                      {el.description}
                    </p>

                    <div className="mt-auto text-center">
                      <Link
                        to={`/viewvehicles/${el.id}`}
                        className="btn btn-primary w-100"
                      >
                        View Vehicles
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </>
  );
}