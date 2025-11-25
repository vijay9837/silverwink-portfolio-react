import { HashLink as Link } from 'react-router-hash-link'
import { RiMenu2Fill } from "react-icons/ri";

function Navbar({ toggleSidenav }) {
  return (
    <div id='navbar' class="w-100 h-13 d-flex align-items-center justify-content-between px-3 bg-navbar">
      <div class="d-flex text-center align-items-center justify-content-center h-100">
        <h2 class="text-black logo fs-3 fw-bold">Vijay</h2>
      </div>
      <div class="nav-middle h-100 w-75 p-0">
        <ul class="d-flex w-100 justify-content-around align-items-center h-100">
          <Link to={"#Profile"} class="nav-links fs-5 text-black text-decoration-none">Home</Link>
          <Link to={"#Projects"} class="nav-links text-black fs-5 text-decoration-none">Portfolio</Link>
        </ul>
      </div>
      <div class="d-flex h-100 align-items-center gap-3">
        <button class="d-flex bg-black rounded-3 px-lg-4 py-lg-3 fw-bolder fs-4 fw-light border-0 align-items-center gap-2 text-light lets-talk-btn">Let's Talk</button>
        <button
          class="bg-light d-flex align-items-center menu-bar-btn justify-content-center p-lg-3 p-3 fs-2 rounded-circle text-light bg-black border-0"
          onClick={toggleSidenav}
        >
          <RiMenu2Fill />
        </button>
      </div>
    </div>
  );
}

export default Navbar;
