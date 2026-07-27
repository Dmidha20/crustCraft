const Navbar = () => {
  return (
    <nav className="flex justify-between items-center px-8 py-4 shadow-md ">
      <h1 className="text-xl font-semibold">🍕CrustCraft</h1>

      <ul className="flex  gap-4">
        <li>
          <button>Login</button>
        </li>

        <li>
          <a>Cart</a>
        </li>
      </ul>
    </nav>
  );
};

export { Navbar };
