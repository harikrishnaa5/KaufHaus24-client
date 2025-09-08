import { navItems } from "../../constants";

const Navbar = () => {
    return (
        <div className="hidden md:flex justify-around text-md text-black p-2 shadow ">
            {navItems.map((item) => {
                return (
                    <h4 key={item.id} className="text-sm text-black cursor-pointer hover:text-orange-600 hover:font-medium transition-all duration-200 ease-in-out">
                        {item.name}
                    </h4>
                );
            })}
        </div>
    );
};

export default Navbar;
