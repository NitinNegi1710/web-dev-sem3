import React from 'react'

export default function UseRef() {
    return (
        <div>
            <div>
                UseRef tbb use krte hai jab humko value chahiye but show nhi krni hai
            </div>
            <div>
                ye state ki value read nhi krta, jo input aaya hai vo change hoga
            </div>
            <div>
                jaise settimeout function me hume value baar baar 0 krni padegi, jisko show krne ki need bhi nhi hai
            </div>
            <div>
                react ko ref ke saath update nhi krna hai, vo firbhi khud hi update hota reheta hai
            </div>
        </div>
    )
}


