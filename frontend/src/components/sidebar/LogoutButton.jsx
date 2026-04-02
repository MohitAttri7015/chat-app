import { BiLogOut } from "react-icons/bi";
import useLogout from "../../hooks/useLogout.js";

const LogoutButton = () => {
    const { logout, isLoggingOut } = useLogout();

    return (
        <div className='mt-auto'>
            {isLoggingOut ? (
                <span className="loading loading-spinner"></span>
            ) : (
                <BiLogOut className='w-6 h-6 text-white cursor-pointer' onClick={logout} />
            )}

        </div>
    );
};
export default LogoutButton;