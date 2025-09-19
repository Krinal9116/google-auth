// import { useState } from "react";
// import { signInWithPopup, signOut } from "firebase/auth";
// import { auth, googleProvider } from "./firebase/config";

// export default function GoogleLogin() {
//   const [user, setUser] = useState(null);

//   const handleLogin = async () => {
//     try {
//       const result = await signInWithPopup(auth, googleProvider);
//       setUser(result.user);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   const handleLogout = async () => {
//     await signOut(auth);
//     setUser(null);
//   };

//   return (
//     <div style={{ textAlign: "center", marginTop: "50px" }}>
//       {user ? (
//         <>
//           <h2>Welcome, {user.displayName}</h2>
//           <img src={user.photoURL} alt="profile" width={80} style={{ borderRadius: "50%" }} />
//           <br /><br />
//           <button onClick={handleLogout}>Logout</button>
//         </>
//       ) : (
//         <button onClick={handleLogin}>Login with Google</button>
//       )}
//     </div>
//   );
// }



import { useState } from "react";
import { signInWithPopup, signOut } from "firebase/auth";
import { auth, googleProvider } from "./firebase/config";

export default function GoogleLogin() {
  const [user, setUser] = useState(null);

  const handleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      setUser(result.user);
      console.log("User data:", result.user); 
    } catch (err) {
      console.error(err);
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    setUser(null);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      {user ? (
        <>
          <h2>Welcome, {user.displayName}</h2>

          {user.photoURL ? (
            <img
              src={user.photoURL}
              alt="profile"
              width={80}
              style={{ borderRadius: "50%", marginTop: "10px" }}
            />
          ) : (
            <p>No profile photo</p>
          )}

          <br /><br />
          <button onClick={handleLogout}>Logout</button>
        </>
      ) : (
        <button onClick={handleLogin}>Login with Google</button>
      )}
    </div>
  );
}
