import { Link } from "react-router-dom";
import { HomeIcon, LogOutIcon, Trash2Icon, UsersIcon } from "lucide-react";
import { isLoggedIn, logout } from "../lib/utils";

// on phones the buttons show only their icon; the text appears from "sm" (640px) up
const navBtn = "btn btn-square sm:w-auto sm:px-4";

const Navbar = () => {
    const handleLogout = () => {
        logout(); // clears token and redirects to /login
    };

    return (
        <header className="bg-base-100 border-b-4 border-black">
            <div className="mx-auto max-w-6xl px-4 py-3">
                <div className="flex items-center justify-between gap-2">
                    <Link to="/HomePage" className="font-display text-3xl sm:text-4xl leading-none">
                        Scriblo
                    </Link>

                    <div className="flex items-center gap-1 sm:gap-3">
                        {isLoggedIn() ? (
                            <>
                                <Link to={"/HomePage"} className={`${navBtn} btn-primary`} title="Home">
                                    <HomeIcon className="size-5" />
                                    <span className="hidden sm:inline">Home</span>
                                </Link>
                                <Link to={"/shared"} className={`${navBtn} btn-ghost`} title="Shared">
                                    <UsersIcon className="size-5" />
                                    <span className="hidden sm:inline">Shared</span>
                                </Link>
                                <Link to={"/trash"} className={`${navBtn} btn-ghost`} title="Trash">
                                    <Trash2Icon className="size-5" />
                                    <span className="hidden sm:inline">Trash</span>
                                </Link>
                                <button onClick={handleLogout} className={`${navBtn} btn-outline`} title="Logout">
                                    <LogOutIcon className="size-5 sm:hidden" />
                                    <span className="hidden sm:inline">Logout</span>
                                </button>
                            </>
                        ) : (
                            <>
                                <Link to="/login" className="btn btn-outline btn-sm sm:btn-md">Login</Link>
                                <Link to="/signup" className="btn btn-outline btn-sm sm:btn-md">Signup</Link>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
};
export default Navbar;