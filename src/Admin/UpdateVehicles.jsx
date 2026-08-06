import { getAuth } from "firebase/auth";
import { collection, doc, getDoc, onSnapshot, Timestamp, updateDoc } from "firebase/firestore";
import { useEffect, useState } from "react";
import { db } from "../Firebase";
import { toast } from "react-toastify";
import { useParams } from "react-router-dom";
import PageLoader from "../components/PageLoader";




export default function UpdateVehicles() {
    const [vehicleName, setVehicleName] = useState("");
    const [categoryId, setCategoryId] = useState("");
    const [categoryName, setCategoryName] = useState("");
    const [image, setImage] = useState(null);
    const [oldImage, setOldImage] = useState("");
    const [fuelType, setFuelType] = useState("");
    const [milenge, setMilenge] = useState("");
    const [seats, setSeats] = useState("");
    const [model, setModel] = useState("");
    const [description, setDescription] = useState("");
    const [load, setLoad] = useState(true);
    const { id } = useParams()

    useEffect(() => {
        const categoryRef = collection(db, "Categories");

        const unsubscribe = onSnapshot(categoryRef, (snapshot) => {
            const categoryData = snapshot.docs.map((doc) => ({
                id: doc.id,
                ...doc.data(),
            }));

            setCategories(categoryData);
        });

        // Show loader for 2 seconds
        const timer = setTimeout(() => {
            setPageLoading(false);
        }, 2000);

        return () => {
            unsubscribe();
            clearTimeout(timer);
        };
    }, []);


    const handleCategory = (e) => {
        const selectedId = e.target.value;

        const selectedCategory = categories.find(
            (item) => item.id === selectedId
        );

        if (selectedCategory) {
            setCategoryId(selectedCategory.id);
            setCategoryName(selectedCategory.categoryName);
        }
    };


    useEffect(() => {
        setLoad(true);
        const fetchVehiclesData = async () => {
            try {
                const docRef = doc(db, "Vehicles", id);
                const docSnap = await getDoc(docRef);

                if (docSnap.exists()) {
                    const vehiclesData = docSnap.data();
                    setVehicleName(vehiclesData.vehicleName);
                    setCategoryId(vehiclesData.categoryId);
                    setCategoryName(vehiclesData.categoryName);
                    setFuelType(vehiclesData.fuelType);
                    setMilenge(vehiclesData.milenge);
                    setSeats(vehiclesData.seats);
                    setOldImage(vehiclesData.image);

                    setModel(vehiclesData.model);
                    setDescription(vehiclesData.description);


                } else {
                    toast.error(" Vehicles not found", { position: "top-center" });
                }
                setLoad(false);
            } catch (error) {
                toast.error("Failed to fetch Vehicles data", { position: "top-center" });
                console.error("Error fetching vehicles data: ", error);
                setLoad(false);
            }
        };

        fetchVehiclesData();
    }, [id]);

    const UpdateVehicles = async (e) => {

        e.preventDefault();
        setLoad(true);


        if (
            vehicleName === "" ||
            categoryId === "" ||
            categoryName === "" ||
            fuelType === "" ||
            milenge === "" ||
            seats === "" ||
            model === "" ||
            description === ""
        ) {
            toast.error("All Fields are mandatory", { position: "top-center" });
            return;
        }


        try {
            const auth = getAuth();
            const user = auth.currentUser;





            // ===========================
            // Upload image to Cloudinary
            // ===========================

            let imageUrl = oldImage;

            if (image) {
                const formData = new FormData();
                formData.append("file", image);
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
                    throw new Error(imageData.error?.message || "Image upload failed");
                }

                imageUrl = imageData.secure_url;
            }
            // ===========================
            // Save to Firestore
            // ===========================

            const docRef = doc(db, "Vehicles", id);
            await updateDoc(docRef, {
                vehicleName,
                categoryId,
                categoryName,
                image: imageUrl,
                fuelType,
                milenge,
                seats,
                model,
                description,
                userId: user.uid,
                status: "Active",
                created_at: Timestamp.now(),
            })





            toast.success("Vehicles Updated successfully!");
            setLoad(false);

        } catch (error) {
            console.error(error);
            toast.error(error.message);
            setLoad(false);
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
                                    <strong>Update Vehicles</strong>
                                </h1>
                                <div className="custom-breadcrumbs">
                                    <a href="index.html">Home</a> <span className="mx-2">/</span>{" "}
                                    <strong>Update Vehicles</strong>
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
                            <h2>Update Vehicles Or Use This Form To Rent A Car</h2>
                            <p>
                                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nemo
                                assumenda, dolorum necessitatibus eius earum voluptates sed!
                            </p>
                        </div>
                    </div>

                    {/* Center Form */}
                    <div className="row justify-content-center">
                        <div className="col-lg-8 col-md-10 col-12">
                            <form action="#" method="post" onSubmit={UpdateVehicles} >
                                {/* Name */}
                                <div className="form-group row">
                                    <div className="col-md-6 mb-4 mb-md-0">
                                        <label> Vehicle Name</label>

                                        <input
                                            type="text"
                                            className="form-control"
                                            placeholder="  VehicleName"
                                            value={vehicleName}
                                            onChange={(e) => setVehicleName(e.target.value)}


                                        />
                                    </div>

                                    <div className="col-md-6 mb-3">
                                        <label>Category Name</label>

                                        <select
                                            className="form-control"
                                            value={categoryId}
                                            onChange={handleCategory}
                                            required
                                        >
                                            <option value="">Select Category</option>

                                            {categories.map((category) => (
                                                <option key={category.id} value={category.id}>
                                                    {category.categoryName}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                    <div className="col-md-6 mb-4 mb-md-0">
                                        <label> Category Name</label>

                                        <input
                                            type="text"
                                            className="form-control"
                                            placeholder="  categoryName"
                                            value={categoryName}
                                            onChange={(e) => setCategoryName(e.target.value)}
                                        />
                                    </div>

                                    <div className="form-group col-md-6 mb-3">
                                        <label>Vehicle Image</label>

                                        <input
                                            type="file"
                                            className="form-control"
                                            accept="image/*"
                                            onChange={(e) => setImage(e.target.files[0])}
                                        />

                                        {/* Show newly selected image */}
                                        {image ? (
                                            <img
                                                src={URL.createObjectURL(image)}
                                                alt="New Preview"
                                                className="img-fluid rounded mt-3"
                                                style={{
                                                    height: "180px",
                                                    width: "100%",
                                                    objectFit: "cover",
                                                }}
                                            />
                                        ) : (
                                            oldImage && (
                                                <img
                                                    src={oldImage}
                                                    alt="Current Vehicle"
                                                    className="img-fluid rounded mt-3"
                                                    style={{
                                                        height: "180px",
                                                        width: "100%",
                                                        objectFit: "cover",
                                                    }}
                                                />
                                            )
                                        )}
                                    </div>

                                    <div className="col-md-6 mb-4 mb-md-0">
                                        <label>FuelType</label>

                                        <input
                                            type="text"
                                            className="form-control"
                                            placeholder=" fuelType"
                                            value={fuelType}
                                            onChange={(e) => setFuelType(e.target.value)}
                                        />
                                    </div>
                                    <div className="col-md-6 mb-4 mb-md-0">
                                        <label>Milenge</label>

                                        <input
                                            type="text"
                                            className="form-control"
                                            placeholder="  milenge"
                                            value={milenge}
                                            onChange={(e) => setMilenge(e.target.value)}
                                        />
                                    </div>
                                    <div className="col-md-6 mb-4 mb-md-0">
                                        <label>Number Of Seats</label>

                                        <input
                                            type="number"
                                            className="form-control"
                                            placeholder="  seats"
                                            value={seats}
                                            onChange={(e) => setSeats(e.target.value)}
                                        />
                                    </div>
                                    <div className="col-md-6 mb-4 mb-md-0">
                                        <label>Model</label>

                                        <input
                                            type="text"
                                            className="form-control"
                                            placeholder=" model"
                                            value={model}
                                            onChange={(e) => setModel(e.target.value)}
                                        />
                                    </div>
                                    <div className="col-12">
                                        <label> Description</label>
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
                                            Add Vehicles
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