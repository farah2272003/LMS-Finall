import { createContext, useEffect, useState } from "react";
export let Usercontext = createContext(0);

export default function UserContextProvider(props) {
    const [userLogin, SetUserLogin] = useState(null)
    const [username, SetUsername] = useState(null)
    const [userEmail, SetUserEmail] = useState(null)

    useEffect(() => {
        if (
            localStorage.getItem("userToken") !== null &&
            localStorage.getItem("UserName") !== null &&
            localStorage.getItem("UserEmail") !== null
        ) {
            SetUserLogin(localStorage.getItem("userToken"))
            SetUsername(localStorage.getItem("UserName"))
            SetUserEmail(localStorage.getItem("UserEmail"))
        }

    },[])

    return <Usercontext.Provider value={{ userLogin, SetUserLogin, username, SetUsername, userEmail, SetUserEmail }}>
        {props.children}
    </Usercontext.Provider>
}