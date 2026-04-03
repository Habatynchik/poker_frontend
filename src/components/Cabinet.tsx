import React, {useEffect, useState} from 'react'
import {api} from "../api/api.ts";
import {Link} from "react-router-dom";

export default function Cabinet(props) {
    const [user, setUser] = useState(null);

    let logout = () => {
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
        window.location.reload();
        setUser(null);
    }

    useEffect(() => {
        if (props.accessToken) {
            api.get("/auth/me", {
                method: "GET",
                headers: {
                    Accept: "application/json",
                    "Content-Type": "application/json",
                    "authorization": "Bearer " + props.accessToken,
                }
            })
                .then(user => setUser(user.data))
                .then(user => console.log(user));
        }
    }, [props.accessToken]);

    return (
        <div>
            {
                !!user
                    ? (<div className="flex gap-4"> {user.name}
                            <div onClick={logout}>Logout</div>
                        </div>
                    )
                    : <Link to={"/"} onClick={logout} > Login </Link>
            }
        </div>)
}

Cabinet.propTypes = {
    accessToken: String,
}
