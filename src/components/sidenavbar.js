import { RxCross1 } from "react-icons/rx";
import { FaRegAddressBook } from "react-icons/fa";
import { HiOutlinePhone } from "react-icons/hi";
import { MdAlternateEmail } from "react-icons/md";
import { HashLink as Link } from 'react-router-hash-link'

function Sidenav({ issidenav, toggleSidenav }) {
    return (
        <div style={{backgroundColor:"#272828ff"}} class={`vh-100 d-flex gap-4 p-4 flex-column sidenav top-0 ${issidenav ? "active" : ""}`}>
            <div class="text-white  w-100"> <RxCross1 class="text-light  fs-1" onClick={toggleSidenav} /></div>
            <div class="logo w-100 d-flex  justify-content-center border-bottom  border-light pb-2  "><h1 class="text-light ">Vijay</h1></div>
            <div class="sidenav-about d-flex py-2 flex-column gap-4 w-100">
                <h2 class="text-light fw-bold">About Us</h2>
                <p class="text-light fs-5">But I must explain to you how all this mistaken idea of denouncing pleasure and praising pain was born and will give you a complete account of the system and expound the actual teachings of the great explore</p>
            </div>
            <div class="sidenav-contact d-flex gap-1   flex-column w-100">
                <h2 class="text-light mb-4 fw-bold">Contact Info</h2>
                <p class="text-light "><FaRegAddressBook />Utter Pradesh , Muzaffarnagar , India</p>
                <p class="text-light"><HiOutlinePhone /> +91-9690564369</p>
                <p class="text-light"><MdAlternateEmail /> vijayyt2003@gmail.com</p>
            </div>
            <div class="sidenav-links d-flex flex-column  gap-3 mt-3">
                <Link class="text-light fw-bold text-decoration-none w-100 fs-3" to={"#Profile"}>Home</Link>
                <Link class="text-light fw-bold text-decoration-none w-100 fs-3 " to={"#Projects"}>Projects</Link>
                <p class="text-light fs-5 mt-3">But I must explain to you how all this mistaken idea of denouncing pleasure and praising pain was born and will give you a complete account of the system and expound the actual teachings of the great explore</p>

            </div>
        </div>
    );
}

export default Sidenav;
