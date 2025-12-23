import React from 'react';
import { Link } from 'react-router-dom';
import './home.css';

export default function Home() {
  return (
    <div className="container">
      <section className="hero">
        <div>
          <h1 className="title">Puripanda Sharat Chandra</h1>
          <p className="subtitle">Data Engineer building scalable and reliable data systems</p>
          <p className="lead">Designing, building, and optimizing data pipelines using modern big-data technologies.</p>
          <div className="ctas">
            <Link className="btn primary" to="/projects">View Projects</Link>
            <a className="btn" href="https://github.com/sharatpuripanda" target="_blank" rel="noreferrer">GitHub</a>
            <a className="btn" href="https://leetcode.com/u/sharatpuripanda/" target="_blank" rel="noreferrer">LeetCode</a>
            <a className="btn" href="https://www.linkedin.com/in/sharat-chandra-puripanda-b2332027b/" target="_blank" rel="noreferrer">Connect on LinkedIn</a>
          </div>
        </div>
      </section>

      <section className="card about">
        <h2>About Me</h2>
        <p>
          I am a Data Engineer at DISH Network with 1 year of hands-on industry experience in
          building and maintaining scalable data pipelines and distributed data systems. I work
          extensively with big-data technologies like Apache Spark, Flink, and AWS EMR, and I enjoy
          solving complex data problems using strong analytical and statistical foundations.
        </p>
        <p>
          I actively practice data structures and algorithms on LeetCode and build real-world data
          engineering projects on GitHub to continuously improve my skills.
        </p>
      </section>

      <section className="card skills">
        <h2>Skills</h2>
        <div className="grid">
          <div>
            <strong>Programming & Querying</strong>
            <p>Python · SQL</p>
          </div>
          <div>
            <strong>Big Data</strong>
            <p>Apache Spark · Apache Flink · AWS EMR · ETL/ELT</p>
          </div>
          <div>
            <strong>Monitoring</strong>
            <p>Dynatrace · Observability</p>
          </div>
          <div>
            <strong>Analytics</strong>
            <p>Statistics · Model Building · Data Analysis</p>
          </div>
          <div>
            <strong>Databases</strong>
            <p>Relational DBs · Data Warehousing</p>
          </div>
          <div>
            <strong>Problem Solving</strong>
            <p>Data Structures & Algorithms · LeetCode</p>
          </div>
        </div>
      </section>

      <section className="card experience">
        <h2>Experience</h2>
        <div className="exp-entry">
          <h3>Data Engineer — DISH Network</h3>
          <p>1 Year of Experience</p>
          <ul>
            <li>Designed and maintained scalable data pipelines using Apache Spark and AWS EMR</li>
            <li>Worked with Apache Flink for real-time data processing</li>
            <li>Built and optimized workflows using Python and SQL</li>
            <li>Monitored performance using Dynatrace</li>
            <li>Applied statistical techniques for analytical use cases</li>
          </ul>
        </div>
      </section>

      <section className="card leetcode">
        <h2>LeetCode</h2>
        <p>Actively solving data structures and algorithms problems to strengthen problem-solving and system design skills.</p>
        <a className="btn" href="https://leetcode.com/u/sharatpuripanda/" target="_blank" rel="noreferrer">View LeetCode Profile</a>
      </section>

      <section className="card education">
        <h2>Education</h2>
        <ul>
          <li>
            <strong>RV College of Engineering</strong> — Bachelor's Degree | 2021 – 2025 · CGPA: 8.56
          </li>
          <li>
            <strong>Sri Venkateshwara Inter College</strong> — Intermediate (12th) · Score: 95%
          </li>
          <li>
            <strong>Sri Chaitanya</strong> — 10th Class · CGPA: 10 / 10
          </li>
        </ul>
      </section>

      <section className="card contact-cta">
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
