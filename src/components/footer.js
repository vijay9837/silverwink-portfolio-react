import { HashLink as Link } from 'react-router-hash-link'
import { LuArrowUpFromDot } from "react-icons/lu";

function Footer() {
    return (
        <div id="footer" class="w-100 h-13 bg-footer  d-flex align-items-center justify-content-between">
            <div class="w-90 mx-auto  d-flex align-items-center justify-content-between ">
                <p class="fw-light text-secondary fs-6">Silverwink. All right Reserved.</p>
                <Link to={"#navbar"}> <button class="bg-primary px-2 fs-2 rounded-3 text-black "><LuArrowUpFromDot /></button></Link>
            </div>
        </div>
    )
}

export default Footer