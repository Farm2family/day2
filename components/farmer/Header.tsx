
"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import "./Header.css";

function header(){
    const router = useRouter();
    const farmername = "Ramu";
    const logout =()=>{
        localStorage.removeItem("token");
        router.push("/");
    }
    return(
        <header className="header">
       
            <div className="logo">
                    🌾 Farm2Home
            </div>
            <div className="greeting">
                    Welcome , {farmername}
            </div>
            <div className="header-right">
                <Link href="/farmer/dachboard/profile">
                    <button className="profile-btn">
                            Profile
                    </button>
                </Link>
                <button onClick={logout} className="logout-btn">Logout

                </button>
            </div>
        
        </header>
    );
}export default header;