import { FaUser, FaShoppingCart } from "react-icons/fa";

const Navbar = () => {
  return (
    <div>

      <div className="container mx-auto flex justify-between">
        <div>
          <a href="#" className="text-3xl sm:text4xl">LAPIDE</a>
        </div>

        <div className="flex gap-6">
          <a href="#cart">
            <FaShoppingCart className="size-5"/>
          </a>
        
          <a href="#shop">
            <FaUser className="size-5" />
          </a>
        </div>
      </div>

    </div>
  )
}

export default Navbar
