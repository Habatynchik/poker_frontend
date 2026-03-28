import {Link} from "react-router-dom";
import {useEffect, useState} from "react";

function HomePage() {

    const [authorized, setAuthorized] = useState(false);
    useEffect(() => {
        setAuthorized(!!localStorage.getItem("accessToken"));
    }, []);

    return (
        <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-gray-50">

            <h1 className="text-3xl font-bold">Poker App</h1>

            <p className="text-gray-600">Welcome. Please login or register.</p>

            {
                !authorized ?
                    <div className="flex gap-4">
                        <Link
                            className="rounded bg-blue-500 px-4 py-2 text-white hover:bg-blue-600"
                            to="/login"
                        >
                            Login
                        </Link>

                        <Link
                            className="rounded bg-green-500 px-4 py-2 text-white hover:bg-green-600"
                            to="/register"
                        >
                            Register
                        </Link>
                    </div> : null
            }

        </div>
    )
}

export default HomePage
