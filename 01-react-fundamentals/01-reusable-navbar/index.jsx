export const Navbar = () => {

    /* Status management (`useState`): Create memory intern to the component */
    const [isOpen, setIsOpen] = React.useState(false);

    return (
        <nav className="navbar">
            <ul>
                <li className="nav-item">
                    <a href="#">Dashboard</a>
                </li>
                <li className="nav-item">
                    <a href="#">Widgets</a>
                </li>
                <li className="nav-item">

                    {/*
                        ORIGINAL FREECODECAMP SETUP (kept for reference):
                        <button onClick={() => setIsOpen(!isOpen)} aria-expanded={isOpen ? "true" : "false"}>Apps</button>

                        Interactivity and Accessibility:
                        1. `onClick`: Toggles the dropdown state safely using the previous state value (`prevIsOpen`).
                        2. `aria-expanded`: Informs screen readers whether the submenu is expanded ("true") or collapsed ("false").
                    */}
                    <button
                        onClick={() => setIsOpen((prevIsOpen) => !prevIsOpen)} aria-expanded={isOpen ? "true" : "false"}
                    >Apps</button>

                    {/*
                        Conditional Rendering:
                        Dynamically determines which CSS class to apply based on the `isOpen` state.
                    */}
                    <ul
                        className={isOpen ? "sub-menu sub-menu--open" : "sub-menu"}
                        aria-label="Apps"
                    >
                        <li><a href="#">Calendar</a></li>
                        <li><a href="#">Chat</a></li>
                        <li><a href="#">Email</a></li>
                    </ul>
                </li>
            </ul>
        </nav>
    );
};
