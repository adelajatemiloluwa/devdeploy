# DevDeploy – Dockerized Notes API

A beginner-friendly REST API built with Node.js and Express, containerized using Docker.

## Project Overview

DevDeploy is a simple Notes API developed to demonstrate fundamental DevOps practices, including Git version control, Docker image creation, container management, and application deployment.

## Technologies Used

- Node.js
- Express.js
- Git and GitHub
- Docker

## Application Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Returns a welcome message |
| GET | `/notes` | Returns a list of notes |
| GET | `/health` | Checks application health |

## Project Structure

```text
devdeploy/
├── app.js
├── package.json
├── package-lock.json
├── Dockerfile
├── .dockerignore
├── .gitignore
└── README.md
```

## Running Locally

Clone the repository:

```bash
git clone https://github.com/adelajatemiloluwa/devdeploy.git
cd devdeploy
```

Install dependencies:

```bash
npm install
```

Start the application:

```bash
npm start
```

The application runs at:

`http://localhost:8000`

## Running with Docker

Build the Docker image:

```bash
docker build -t devdeploy .
```

Run the container:

```bash
docker run -d -p 8000:8000 --name devdeploy-container devdeploy
```

View running containers:

```bash
docker ps
```

View application logs:

```bash
docker logs devdeploy-container
```

Stop the container:

```bash
docker stop devdeploy-container
```

## Testing

Open these endpoints in your browser:

- http://localhost:8000/
- http://localhost:8000/notes
- http://localhost:8000/health

## Learning Objectives

This project demonstrates:

- Basic Git workflows and version control.
- Creating and managing Docker images.
- Writing a Dockerfile.
- Running containers with port mapping.
- Inspecting container logs.
- Documenting application deployment procedures.

## Author

Adelaja Temiloluwa

**Project:** DevDeploy – First Dockerized Notes API

## Internship

This project was built during the remote [DevOps internship](https://www.skill-me-intern.in/internships/devops?utm_source=github&utm_medium=readme&utm_campaign=project_readme) at [SkillMe](https://www.skill-me-intern.in/?utm_source=github&utm_medium=readme). Each weekly milestone was reviewed and approved by the SkillMe team.

[![SkillMe DevOps internship](https://img.shields.io/static/v1?label=SkillMe&message=DevOps%20internship&color=4f46e5)](https://www.skill-me-intern.in/portfolio.html?student_id=5793)

Verified Proof of Work: https://www.skill-me-intern.in/portfolio.html?student_id=5793
