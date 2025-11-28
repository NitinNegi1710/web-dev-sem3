import React, { useState } from "react";

export default function UserForm() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");

    const handleSubmit = e => {
        e.preventDefault();
        alert(`Name:${name}, Email:${email}`);
    }

    return (
        <form onSubmit={handleSubmit}>
            <h2>Sign in</h2>
            <input value={name} onChange={e => setName(e.target.value)} />
            <br />
            <input value={email} onChange={e => setEmail(e.target.value)} />
            <br />
            <button type="submit">Submit</button>
        </form>
    );
}































// import React, { useState } from "react";

// export default function UserForm() {
//     const [name, setName] = useState("");
//     const [email, setEmail] = useState("");

//     const handleSubmit = (e) => {
//         e.preventDefault();
//         alert(`Name: ${name}, Email: ${email}`);
//     };

//     return (
//         <form onSubmit={handleSubmit}>
//             <h2> User Form</h2>

//             <label>
//                 Name:
//                 <input
//                     type="text"
//                     value={name}
//                     onChange={(e) => setName(e.target.value)}
//                 />
//             </label>
//             <br />

//             <label>
//                 Email:
//                 <input
//                     type="email"
//                     value={email}
//                     onChange={(e) => setEmail(e.target.value)}
//                 />
//             </label>
//             <br />

//             <button type="submit">Submit</button>

//             <p>
//                 <b>Preview:</b> Name: {name}, Email: {email}
//             </p>
//         </form>
//     );
// }