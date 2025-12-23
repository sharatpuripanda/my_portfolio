import { Link, Outlet } from 'react-router-dom';
import './Layout.css';

function Layout() {
    return (
        <div className="app-shell">
            <header className="navbar">
                <div className="brand">
                    <Link to="/" className="brand-link">Puripanda Sharat Chandra</Link>
                </div>
                <nav className="nav-links">
                    <Link to="/">Home</Link>
                    <Link to="/projects">Projects</Link>
                    <Link to="/contact">Contact</Link>
                </nav>
                <div className="nav-ctas">
                    <a href="https://github.com/sharatpuripanda" target="_blank" rel="noreferrer">GitHub</a>
                    <a href="https://leetcode.com/u/sharatpuripanda/" target="_blank" rel="noreferrer">LeetCode</a>
                    <a href="https://www.linkedin.com/in/sharat-chandra-puripanda-b2332027b/" target="_blank" rel="noreferrer">LinkedIn</a>
                </div>
            </header>

            <main className="content">
                <Outlet />
            </main>
        </div>
    );
}

export default Layout;
