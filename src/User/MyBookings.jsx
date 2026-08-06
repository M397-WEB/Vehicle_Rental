import { useEffect, useState } from "react";
import { getAuth } from "firebase/auth";
import { collection, onSnapshot, query, where } from "firebase/firestore";
import { Link } from "react-router-dom";
import { db } from "../Firebase";
import { ClipLoader } from "react-spinners";

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [load, setLoad] = useState(true);

  useEffect(() => {
    const auth = getAuth();
    const user = auth.currentUser;

    if (!user) {
      setLoad(false);
      return;
    }

    const q = query(
      collection(db, "Bookings"),
      where("customerId", "==", user.uid)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const bookingData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      bookingData.sort(
        (a, b) => b.created_at?.seconds - a.created_at?.seconds
      );

      setBookings(bookingData);
      setLoad(false);
    });

    return () => unsubscribe();
  }, []);

  const getStatusClass = (status) => {
    switch (status) {
      case "Approved":
        return "success";
      case "Rejected":
        return "danger";
      case "Completed":
        return "primary";
      default:
        return "warning";
    }
  };

  if (load) {
    return (
      <div
        style={{
          width: "100%",
          height: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <ClipLoader color="#4d6399" size={80} />
      </div>
    );
  }

  return (
    <>
      {/* Hero */}

      <div
        className="hero inner-page"
        style={{ backgroundImage: 'url("/images/hero_1_a.jpg")' }}
      >
        <div className="container">
          <div className="row align-items-end">
            <div className="col-lg-6">
              <div className="intro">
                <h1>
                  <strong>My Bookings</strong>
                </h1>

                <div className="custom-breadcrumbs">
                  <Link to="/">Home</Link>
                  <span className="mx-2">/</span>
                  <strong>My Bookings</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Booking Section */}

      <div className="site-section bg-light py-5">
        <div className="container">
          {bookings.length === 0 ? (
            <div className="alert alert-info text-center">
              No bookings found.
            </div>
          ) : (
            <div className="row">
              {bookings.map((booking) => (
                <div className="col-lg-6 mb-4" key={booking.id}>
                  <div
                    className="card border-0 shadow h-100"
                    style={{ borderRadius: "15px" }}
                  >
                    <img
                      src={booking.image}
                      alt={booking.vehicleName}
                      className="card-img-top"
                      style={{
                        height: "250px",
                        objectFit: "cover",
                      }}
                    />

                    <div className="card-body">

                      <div className="d-flex justify-content-between align-items-center mb-3">
                        <h4>{booking.vehicleName}</h4>

                        <span
                          className={`badge bg-${getStatusClass(
                            booking.status
                          )} fs-6`}
                        >
                          {booking.status}
                        </span>
                      </div>

                      <p>
                        <strong>Category:</strong> {booking.categoryName}
                      </p>

                      <p>
                        <strong>Model:</strong> {booking.model}
                      </p>

                      <p>
                        <strong>Fuel:</strong> {booking.fuelType}
                      </p>

                      <p>
                        <strong>Seats:</strong> {booking.seats}
                      </p>

                      <p>
                        <strong>Mileage:</strong> {booking.milenge} km/l
                      </p>

                      <p>
                        <strong>Rent / Day:</strong> ₹{booking.rent}
                      </p>

                      <hr />

                      <p>
                        <strong>Customer:</strong> {booking.customerName}
                      </p>

                      <p>
                        <strong>Email:</strong> {booking.email}
                      </p>

                      <p>
                        <strong>Contact:</strong> {booking.contact}
                      </p>

                      <hr />

                      <p>
                        <strong>Start Date:</strong> {booking.startDate}
                      </p>

                      <p>
                        <strong>End Date:</strong> {booking.endDate}
                      </p>

                      <h5 className="text-success fw-bold">
                        Total Rent : ₹{booking.totalRent}
                      </h5>
                    </div>

                    <div className="card-footer bg-white border-0 text-end">
                      <small className="text-muted">
                        Booked on{" "}
                        {booking.created_at?.toDate().toLocaleDateString()}
                      </small>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}