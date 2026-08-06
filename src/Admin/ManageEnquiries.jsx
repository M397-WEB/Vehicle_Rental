import { collection, onSnapshot } from "firebase/firestore"
import { useEffect, useState } from "react"
import { db } from "../Firebase"

export default function ManageEnquiries(){
      const [data, setData] = useState([])
    
        useEffect(() => {
            const getQueries = () => {
                const queryRef = collection(db, "queries")
                const unsubscribe = onSnapshot(queryRef, (snapshot) => {
                    const queries = snapshot.docs.map(doc => ({
                        id: doc.id,
                        ...doc.data()
                    }))
                    setData(queries);
                   
                })
                return () => unsubscribe();
            }
            getQueries();
        }, [])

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
              <strong>Manage Enquiries</strong>
            </h1>
            <div className="custom-breadcrumbs">
              <a href="index.html">Home</a> <span className="mx-2">/</span>{" "}
              <strong>Manage Enquiries</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <div className="site-section bg-light" id="contact-section">
  <div className="container">
    {/* Heading */}
    <div className="row justify-content-center text-center">
      <div className="col-lg-7">
        <h2> Manage Enquiries
          </h2>
      </div>
    </div>

     <div className="container-xxl py-5">
                <div className="container">
                    
                    <div className="row g-5">
                        <div className="col-lg-12  wow fadeInUp" data-wow-delay="0.5s">
                            <table className="table table-bordered">
                                <thead>
                                    <tr>
                                        <th scope="col">Sr NO.</th>
                                        <th scope="col">Name</th>
                                         <th scope="col">Email</th>
                                        <th scope="col">Subject</th>
                                        <th scope="col">Message</th>
                                        <th scope="col">Reply</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {data.map((el, index) => (
                                        <>
                                            <tr >
                                                <th scope="row">{index + 1}</th>
                                                <td>{el.name}</td>
                                                 <td>{el.email}</td>
                                                  <td>{el.subject}</td>
                                                   <td>{el.message}</td>
                                                
                                              <td>
 <a
                        href={`https://mail.google.com/mail/?view=cm&to=${el.email}&su=Replying to your enquiry&body=Hi ${el.name},`}
                        target="_blank"
                        rel="noopener noreferrer"
                        >
                        <button className="btn">✉ Reply</button>
                        </a>
                                

                                            </td>
                                                
                                            </tr>

                                        </>
                                    ))}



                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>

  </div>
</div>
        
        
        </>
    )
}