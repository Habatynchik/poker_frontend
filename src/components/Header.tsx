import {Link} from "react-router-dom";
import Cabinet from "./Cabinet.tsx";
import {useEffect, useState} from "react";
import {api} from "../api/api.ts";

function Header() {

    const [accessToken, setAccessToken] = useState("");
    const [refreshToken, setRefreshToken] = useState("");

    useEffect(() => {
        async function func() {
            setAccessToken(localStorage.getItem("accessToken"));
            setRefreshToken(localStorage.getItem("refreshToken"));

            if (accessToken && refreshToken) {

                try {
                    await api.post("/auth/verify", {
                        "token": accessToken,
                    });
                    let refreshTokenResp = await api.post("/auth/refresh", {
                        refreshToken,
                    })
                    if (refreshTokenResp.data?.accessToken) {
                        localStorage.setItem("accessToken", accessToken)
                    }
                } catch (error) {
                    localStorage.removeItem("accessToken")
                    localStorage.removeItem("refreshToken")
                }
            }
        }

        func()
    }, [accessToken, refreshToken])

    return (
        <header className="flex justify-around w-full">
            <Link to="/">
                Main
            </Link>
            <Link to="/">
                Rooms
            </Link>

            <Cabinet accessToken={accessToken}/>

        </header>
    )
}

export default Header
