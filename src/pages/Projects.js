import React from 'react';
import './projects.css';

const projects = [
  {
    title: 'Scalable Data Pipeline for Analytics',
    description: 'Built an end-to-end ETL pipeline using Python, Spark, and SQL to process large datasets efficiently.',
    stack: 'Python · Apache Spark · SQL',
    link: 'https://github.com/sharatpuripanda'
  }
];

export default function Projects() {
  return (
    <div className="container">
      <section className="card projects-list">
        <h2>Projects</h2>
        <div className="grid">
          {projects.map((p) => (
            <div key={p.title} className="project-card">
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              <p className="muted">{p.stack}</p>
              <a className="btn" href={p.link} target="_blank" rel="noreferrer">View on GitHub</a>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
