import { doc, getDoc, Timestamp, updateDoc } from "firebase/firestore";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { db } from "../Firebase";
import { toast } from "react-toastify";
import { getAuth } from "firebase/auth";
import PageLoader from "../components/PageLoader";

export default function UpdateCategory() {
  const [categoryName, setCategoryName] = useState("");
  const [poster, setPoster] = useState(null);
  const [posterPreview, setPosterPreview] = useState("");
  const [description, setDescription] = useState("");
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitLoading, setSubmitLoading] = useState(false);
  const nav = useNavigate()

  const { id } = useParams();




  useEffect(() => {
    const fetchCategoryData = async () => {
      try {
        const docRef = doc(db, "Categories", id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          const categoryData = docSnap.data();
          setCategoryName(categoryData.categoryName);
          setPosterPreview(categoryData.poster);
          setDescription(categoryData.description);
        } else {
          toast.error("Category not found", { position: "top-center" });
        }
      } catch (error) {
        toast.error("Failed to fetch category data", { position: "top-center" });
        console.error("Error fetching category data: ", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCategoryData();
  }, [id]);
  const updateCategory = async (e) => {
    e.preventDefault();
    setSubmitLoading(true);



    try {
      const auth = getAuth();
      const user = auth.currentUser;

      if (!user) {
        toast.error("user is not authenticated", { position: "top-center" });
        return;
      }
      // Default old poster
      let posterUrl = posterPreview;

      // Upload only if new poster selected
      if (poster) {

        const formData = new FormData();
        formData.append("file", poster);
        formData.append("upload_preset", "vehiclerental_upload");

        const response = await fetch(
          "https://api.cloudinary.com/v1_1/di1nxzfwg/image/upload",
          {
            method: "POST",
            body: formData,
          }
        );

        const imageData = await response.json();

        if (!response.ok) {
          throw new Error(imageData.error?.message);
        }

        posterUrl = imageData.secure_url;
      }



      const docRef = doc(db, "Categories", id);
      await updateDoc(docRef, {
        categoryName,
        poster: posterUrl,
        description,
        userId: user.uid,


        status: "active",
        updated_at: Timestamp.now(),
      });

      toast.success("Data updated successfully", { position: "top-center" });
      setTimeout(() => {
        setSubmitLoading(false);
        nav("/admin/managecategory")
      }, 2000)


    } catch (error) {
      toast.error("Something Went Wrong", { position: "top-center" });
      console.error("Error updating category: ", error);
      setSubmitLoading(false);
    }
  };

  if (loading || submitLoading) {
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
                  <strong>Update Category</strong>
                </h1>
                <div className="custom-breadcrumbs">
                  <a href="index.html">Home</a> <span className="mx-2">/</span>{" "}
                  <strong>Update Category</strong>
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
              <h2> Update Category Or Use This Form To Rent A Car</h2>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nemo
                assumenda, dolorum necessitatibus eius earum voluptates sed!
              </p>
            </div>
          </div>

          {/* Center Form */}
          <div className="row justify-content-center">
            <div className="col-lg-8 col-md-10 col-12">
              <form action="#" method="post" onSubmit={updateCategory}>
                {/* Name */}
                <div className="form-group row">
                  <div className="col-12">
                    <label>Category Name</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="  CategoryName"
                      value={categoryName}
                      onChange={(e) => setCategoryName(e.target.value)}
                    />
                  </div>


                  <div className="col-12">
                    <label>Category Image</label>

                    <input
                      type="file"
                      className="form-control"
                      accept="image/*"
                      onChange={(e) => {
                        setPoster(e.target.files[0]);
                        setPosterPreview(URL.createObjectURL(e.target.files[0]));
                      }}
                    />

                    {posterPreview && (
                      <img
                        src={posterPreview}
                        alt="Poster"
                        className="img-fluid rounded shadow mt-3"
                        style={{
                          width: "100%",
                          height: "250px",
                          objectFit: "cover"
                        }}
                      />
                    )}
                  </div>
                  <div className="col-12">
                    <label> Category Description</label>
                    <textarea
                      name=""
                      id=""
                      className="form-control"
                      placeholder="Description"
                      cols={30}
                      rows={10}
                      defaultValue={""}
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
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
                      Update Category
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