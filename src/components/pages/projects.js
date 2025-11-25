import { Link } from "react-router-dom";
function Projects() {


    return (
        <div
            id="Projects"
            className="w-100 min-vh-100 d-flex flex-column align-items-center bg-secondry px-2 py-5"
        >
            <h1

                className="complete-project-text "
            >
                Complete Project
            </h1>

            <div
                class="text-center w-100 text-light fs-2">
                Look at my portfolio and give me your feedback
            </div>

            <div className="projects-container w-80 my-5 d-flex flex-wrap mx-auto  ">
                <div
                    className="projects-card projects-body position-relative"
                >
                    <div className="project-thumbnail">
                        <img src="/png/project1.jpg" alt="Harry Potter Project" />
                    </div>
                    <div className="projects-overlay"></div>
                    <div className="projects-controls col-12 p-2 h-100 d-flex flex-column gap-1 justify-content-between">
                        <div className="col-9">
                            <h2 className="text-primary m-0">Harry Potter</h2>
                            <p className="text-light m-0">React JS, AOS</p>
                        </div>

                        <div className="d-flex gap-2">
                            <Link className="w-100" target="_blank" to="https://harrypotterreactapp.vercel.app/">
                                <button className="w-100 bg-primary p-2 border-0 rounded-2">
                                    Live Preview
                                </button>
                            </Link>

                            <Link className="w-100" to="#">
                                <button className="w-100 bg-primary p-2 border-0 rounded-2">
                                    View Documentary
                                </button>
                            </Link>
                        </div>
                    </div>
                </div>

                <div

                    className="projects-card projects-body position-relative"
                >
                    <div className="project-thumbnail">
                        <img src="/png/project2.jpg" alt="Air Quality Project" />
                    </div>

                    <div className="projects-overlay"></div>

                    <div className="projects-controls col-12 p-2 h-100 d-flex flex-column gap-1 justify-content-between">
                        <div className="col-9">
                            <h2 className="text-primary m-0">Air Quality</h2>
                            <p className="text-light m-0">React JS, AOS, React-Leaflet</p>
                        </div>

                        <div className="d-flex gap-2">
                            <Link className="w-100" target="_blank" to="https://aqi-project-react.vercel.app/">
                                <button className="w-100 bg-primary p-2 border-0 rounded-2">
                                    Live Preview
                                </button>
                            </Link>

                            <Link className="w-100" to="#">
                                <button className="w-100 bg-primary p-2 border-0 rounded-2">
                                    View Documentary
                                </button>
                            </Link>
                        </div>
                    </div>
                </div>


            </div>
        </div>
    );
}

export default Projects;
