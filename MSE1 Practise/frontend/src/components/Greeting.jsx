import React, { useState } from "react";

export default function Greeting() {
    const [loggedIn, setLoggedIn] = useState(false);
    const [password, setPassword] = useState("");

    const login = () => password === "123" ? setLoggedIn(true) : alert("Wrong password!");
    const logout = () => { setLoggedIn(false); setPassword(""); };

    return (
        <div>
            <h2>{loggedIn ? "Welcome ji😊" : "Please Login"}</h2>
            {!loggedIn ?
                <>
                    <input type="text" value={password} onChange={e => setPassword(e.target.value)} />
                    <button onClick={login}>Login</button>
                </>
                :
                <button onClick={logout}>Logout</button>
            }
        </div>
    );
}























// import React, { useState } from "react";

// export default function Greeting() {
//     const [loggedIn, setLoggedIn] = useState(false);
//     const [pass, setPass] = useState("");

//     function login() {
//         if (pass === "123") {
//             setLoggedIn(true);
//         } else {
//             alert("Wrong password!");
//         }
//     }

//     function logout() {
//         setLoggedIn(false);
//         setPass("");
//     }

//     return (
//         <div>
//             <h2>{loggedIn ? "Welcome ji 😊" : "Please Login"}</h2>

//             {!loggedIn ? (
//                 <>
//                     <input
//                         type="password"
//                         placeholder="Enter password"
//                         value={pass}
//                         onChange={(e) => setPass(e.target.value)}
//                     />
//                     <button onClick={login}>Login</button>
//                 </>
//             ) : (
//                 <button onClick={logout}>Logout</button>
//             )}
//         </div>
//     );
// }