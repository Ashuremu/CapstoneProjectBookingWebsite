import React, { useState, useEffect } from "react";
import { useAuth } from "../contexts/authContext";
import { db } from "../firebase/firebase";
import { ref, get } from "firebase/database";
import Managepackages from "../pages/managePackage"; // Import AdminDashboard component

const ManagePackageCheck = () => {
  const { currentUser } = useAuth();
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    if (currentUser) {
      // Fetch user data from the database
      const userRef = ref(db, `/users/${currentUser.uid}`);
      get(userRef)
        .then((snapshot) => {
          if (snapshot.exists()) {
            const userData = snapshot.val();
            setIsAdmin(userData.admin === "yes"); // Check if user is admin
          } else {
            console.log("No user data available");
          }
        })
        .catch((error) => {
          console.error("Error fetching user data:", error.message);
        });
    }
  }, [currentUser]);


  return (
    <div>
      {/* Header */}
      {/* Header content */}
      {/* End Header */}

      {/* Render AdminDashboard only if user is admin */}
      {isAdmin && <Managepackages />}
    </div>
  );
};

export default ManagePackageCheck;
