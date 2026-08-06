import { addDoc, collection, Timestamp } from "firebase/firestore";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { db } from "../Firebase";
import PageLoader from "../components/PageLoader";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [load, setLoad] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoad(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const addQueries = async (e) => {
    e.preventDefault();
    setLoad(true);

    if (name === "" || email === "" || subject === "" || message === "") {
      toast.error("All Fields are mandatory", {
        position: "top-center",
      });
      return;
    }

    try {
      const queryRef = collection(db, "queries");

      const newQuery = {
        name,
        email,
        subject,
        message,
        status: "active",
        created_at: Timestamp.now(),
      };

      await addDoc(queryRef, newQuery);

      toast.success("Message Sent Successfully", {
        position: "top-center",
      });
      setTimeout(() => {
        setLoad(false);
      }, 2000);

    } catch (error) {
      toast.error("Something Went Wrong", {
        position: "top-center"
      });
      setTimeout(() => {
        setLoad(false);
      }, 2000);
      console.log(error);
    }
  };
  
  if (load) {
    return <PageLoader size={80} color="#0d6efd" />;
  }

  return(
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
              <strong>Contact</strong>
            </h1>
            <div className="custom-breadcrumbs">
              <a href="index.html">Home</a> <span className="mx-2">/</span>{" "}
              <strong>Contact</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <div className="site-section bg-light" id="contact-section">
    <div className="container">
      <div className="row justify-content-center text-center">
        <div className="col-7 text-center mb-5">
          <h2>Contact Us Or Use This Form To Rent A Car</h2>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nemo
            assumenda, dolorum necessitatibus eius earum voluptates sed!
          </p>
        </div>
      </div>
      <div className="row">
        <div className="col-lg-8 mb-5">
          <form action="#" method="post" onSubmit={addQueries}>
            <div className="form-group row">
              <div className="col-md-6 mb-4 mb-lg-0">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Name"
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
&nbsp;&nbsp;


               <div className="col-12">
                <input
                  type="text"
                  className="form-control"
                  placeholder="subject"
                   value={subject}
                          onChange={(e) => setSubject(e.target.value)}
                />
              </div>
            </div>
            <div className="form-group row">
              <div className="col-md-12">
                <textarea
                  name=""
                  id=""
                  className="form-control"
                  placeholder="Write your message."
                  cols={30}
                  rows={10}
                  defaultValue={""}
                    value={message}
                            onChange={(e) => setMessage(e.target.value)}
                />
              </div>
            </div>
            <div className="form-group row">
              <div className="col-md-6 mr-auto">
                <input
                  type="submit"
                  className="btn btn-block btn-primary text-white py-3 px-5"
                 
                  defaultValue="Send Message"
                />
              </div>
            </div>
          </form>
        </div>
        <div className="col-lg-4 ml-auto">
          <div className="bg-white p-3 p-md-5">
            <h3 className="text-black mb-4">Contact Info</h3>
            <ul className="list-unstyled footer-link">
              <li className="d-block mb-3">
                <span className="d-block text-black">Address:</span>
                <span>34 Street Name, City Name Here, United States</span>
              </li>
              <li className="d-block mb-3">
                <span className="d-block text-black">Phone:</span>
                <span>+1 242 4942 290</span>
              </li>
              <li className="d-block mb-3">
                <span className="d-block text-black">Email:</span>
                <span>info@yourdomain.com</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </div>
</>

    )
}