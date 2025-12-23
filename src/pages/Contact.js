import React from 'react';
import './contact.css';

export default function Contact() {
    return (
        <div className="container">
            <section className="card contact-page">
                <h2>Contact</h2>
                <p>Open to opportunities, collaborations, and challenging data engineering problems.</p>
                <div className="ctas">
                    <a className="btn" href="https://www.linkedin.com/in/sharat-chandra-puripanda-b2332027b/" target="_blank" rel="noreferrer">LinkedIn</a>
                    <a className="btn" href="https://github.com/sharatpuripanda" target="_blank" rel="noreferrer">GitHub</a>
                    <a className="btn" href="https://leetcode.com/u/sharatpuripanda/" target="_blank" rel="noreferrer">LeetCode</a>
                </div>
            </section>
        </div>
    );
}
