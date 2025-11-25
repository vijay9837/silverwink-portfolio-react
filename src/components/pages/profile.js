import { BsArrowUpRight } from "react-icons/bs";
import Typed from "typed.js";
import { IoMdPlayCircle } from "react-icons/io";

function Profile() {
  return (
    <div
      id="Profile"
      className="w-100 d-flex align-items-center justify-content-center bg-primary position-relative overflow-hidden"
    >
      <div className="w-100 h-100 profile-wrapper position-relative">
        <div className="mern-stack-text">
          <h1>I'M A MERN STACK</h1>
        </div>

        <div className="developer-text">
          <h1>
            DEV<span className="developer-middle-text">ELO</span>PER
          </h1>
        </div>

        <div className="person-img">
          <img src="/png/person.png" alt="Person" />
        </div>

        <div className="star-img">
          <img src="/png/star2.png" alt="Star" />
        </div>
      </div>
    </div>
  );
}

export default Profile;
