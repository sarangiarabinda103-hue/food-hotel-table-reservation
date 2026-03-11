import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const [open, setOpen] = useState(false);
  const [currentAdmin, setCurrentAdmin] = useState(() => {
    const loggedInAdmin = localStorage.getItem('currentAdmin');
    return loggedInAdmin ? JSON.parse(loggedInAdmin) : null;
  });
  const menuRef = useRef(null);
  const navigate = useNavigate();

  // Listen for authentication changes
  useEffect(() => {
    const checkAuthStatus = () => {
      const loggedInAdmin = localStorage.getItem('currentAdmin');
      setCurrentAdmin(loggedInAdmin ? JSON.parse(loggedInAdmin) : null);
    };

    // Check immediately
    checkAuthStatus();

    // Listen for storage changes (in case of logout in another tab)
    window.addEventListener('storage', checkAuthStatus);

    return () => {
      window.removeEventListener('storage', checkAuthStatus);
    };
  }, []);

  const toggleMenu = () => {
    setOpen(!open);
  };

  const closeMenu = () => {
    setOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('currentAdmin');
    setCurrentAdmin(null);
    alert('You have been logged out. Please log in again to access admin features.');
    navigate('/');
    closeMenu();
  };

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    if (open) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [open]);

  return (
    <nav className="relative z-50" ref={menuRef}>

      {/* Dynamic Gradient Background */}
      <div className="bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 animate-gradient-x shadow-lg">

        {/* Container */}
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4 text-white">

          {/* Logo */}
          <Link to="/" className="text-2xl font-bold tracking-wider hover:text-yellow-300 transition">
            FoodHotel
          </Link>

          {/* Desktop Menu */}
          <ul className="hidden md:flex items-center space-x-8 font-medium">
            <li><Link to="/" className="hover:text-yellow-300 cursor-pointer transition" onClick={closeMenu}>Home</Link></li>
            <li><Link to="/reservation" className="hover:text-yellow-300 cursor-pointer transition" onClick={closeMenu}>Reservation</Link></li>
            <li>
              <Link
                to={currentAdmin ? "/admin-dashboard" : "/admin-login"}
                className="hover:text-yellow-300 cursor-pointer transition"
                onClick={closeMenu}
              >
                {currentAdmin ? "Admin" : "Admin Login"}
              </Link>
            </li>
          </ul>

          {/* Buttons */}
          <div className="hidden md:flex space-x-4">
            {currentAdmin ? (
              <>
                <span className="text-white px-2 py-1">Welcome, {currentAdmin.fullName}</span>
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 border border-white rounded hover:bg-white hover:text-black transition"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/admin-login">
                  <button className="px-4 py-2 border border-white rounded hover:bg-white hover:text-black transition">
                    Login
                  </button>
                </Link>
                <Link to="/admin-registration">
                  <button className="px-4 py-2 border border-white rounded hover:bg-white hover:text-black transition">
                    Register
                  </button>
                </Link>
              </>
            )}
            <Link to="/reservation">
              <button className="px-4 py-2 bg-yellow-400 text-black rounded hover:bg-yellow-300 transition">
                Book Table
              </button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-3xl focus:outline-none"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            {open ? '✕' : '☰'}
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden absolute top-full left-0 right-0 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 shadow-lg transition-all duration-300 ease-in-out ${
          open ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'
        }`}>
          <div className="flex flex-col px-6 pb-4 space-y-3 text-white">
            <Link to="/" className="hover:text-yellow-300 transition py-2" onClick={closeMenu}>Home</Link>
            <Link to="/reservation" className="hover:text-yellow-300 transition py-2" onClick={closeMenu}>Reservation</Link>
            <Link
              to={currentAdmin ? "/admin-dashboard" : "/admin-login"}
              className="hover:text-yellow-300 transition py-2"
              onClick={closeMenu}
            >
              {currentAdmin ? "Admin" : "Admin Login"}
            </Link>

            <div className="flex flex-col space-y-2 pt-2 border-t border-white/20">
              {currentAdmin ? (
                <>
                  <span className="text-white px-2 py-1 text-sm">Welcome, {currentAdmin.fullName}</span>
                  <button
                    onClick={handleLogout}
                    className="w-full border border-white py-2 rounded hover:bg-white hover:text-black transition"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/admin-login" onClick={closeMenu}>
                    <button className="w-full border border-white py-2 rounded hover:bg-white hover:text-black transition">
                      Login
                    </button>
                  </Link>
                  <Link to="/admin-registration" onClick={closeMenu}>
                    <button className="w-full border border-white py-2 rounded hover:bg-white hover:text-black transition">
                      Register
                    </button>
                  </Link>
                </>
              )}

              <Link to="/reservation" onClick={closeMenu}>
                <button className="w-full bg-yellow-400 text-black py-2 rounded hover:bg-yellow-300 transition">
                  Book Table
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;