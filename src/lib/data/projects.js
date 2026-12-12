import pyinaboxLogo from '$lib/assets/projects/py-in-a-box.png'
import pythonRunner from '$lib/assets/projects/demos/python-runner.png'

import sdcLogo from '$lib/assets/projects/sdc-club-logo.png'
import sdcDemo from '$lib/assets/projects/demos/sdc-website.png'

import twr360 from '$lib/assets/experience/twr360.png'
import twr360Demo from '$lib/assets/projects/demos/twr360-chatbot.png'

import mergedDemo from '$lib/assets/projects/demos/merged.png'
import familyBank from '$lib/assets/projects/demos/family-bank.png'
import weatherApp from '$lib/assets/projects/demos/weather-app.png'

// Project List
const projects = [
    {
        "title": "Merged: Social Media for Developers",
        "image": "",
        "demo-image": mergedDemo,
        "company": "Portfolio Project",
        "location": "Lynchburg, VA",
        "date": "March 2026 - May 2026",
        "skills": ["React Native", "Express.js", "SQLite", "REST APIs"],
        "highlights": [
            "Gesture-Driven Developer Matching",
            "Algorithmic Video Feed for Discovery",
            "Cursor-Paginated REST APIs"
        ],
        "context": "Our team set out to build a large-scale application solving a problem of our choice for a mini-capstone course, and identified a gap in dedicated social platforms for developers to share projects and connect with one another.",
        "description": [
            "Architected a full-stack mobile application using React Native and an Express.js backend, delivering a gesture-driven developer matching system and an algorithmic vertical video feed (Repo Reels) for open-source project discovery. Designed a normalized SQLite schema and REST APIs with cursor pagination to optimize feed latency."
        ],
        "link": "https://github.com/jeffreyv101/Merged"
    },
    {
        "title": "Script Workflow Execution Environment",
        "image": pyinaboxLogo,
        "demo-image": pythonRunner,
        "company": "CloudFit Software",
        "location": "Lynchburg, VA",
        "date": "August 2025 - May 2026",
        "highlights": [
            "KubernetesClient SDK Integration",
            "Sandboxed Job Orchestration",
            "Container Log Streaming"
        ],
        "skills": ["C#/.NET", "Kubernetes", "Docker", "KubernetesClient SDK"],
        "description": [
            "Engineered a C#/.NET workflow extension using the official KubernetesClient SDK to programmatically provision, schedule, and orchestrate containerized job executions for Python and PowerShell automation scripts. Designed secure, sandboxed execution runtimes via Docker and Kubernetes Jobs, injecting scripts and arguments dynamically through environment variables and streaming container logs to track job completion and error telemetry."
        ],
        "link": "NA"
    },
    {
        "title": "Family Financial Literacy Application",
        "skills": ["Next.js", "Supabase", "Tailwind CSS", "TypeScript"],
        "image": "",
        "demo-image": familyBank,
        "highlights": [
            "Comprehensive Financial Education Platform",
            "Virtual Banking System for Kids",
            "Parental Controls and Monitoring"
        ],
        "context": "Identified a gap in dedicated tools for teaching kids financial literacy and built a full-stack platform to fill it.",
        "description": [
            "Developed a comprehensive family financial education platform that lets parents teach children money management through a virtual banking system, including virtual bank accounts, transactions, savings goals, parental controls, and educational resources for families to learn personal finance together."
        ],
        "link": "https://familyfinlit.org"
    },
    {
        "title": "TWR360 Generative AI Chatbot",
        "skills": ["Node.js", "Google Gemini", "Google Cloud Platform", "AWS EC2", "S3"],
        "image": twr360,
        "demo-image": twr360Demo,
        "company": "Trans World Radio",
        "location": "Cary, NC",
        "date": "May 2024 - Aug 2024",
        "highlights": [
            "Generative AI Chatbot Integration",
            "Content Discovery Enhancement"
        ],
        "context": "",
        "description": [
            "Built a production generative AI assistant for the TWR360 platform using the Google Generative AI API and custom backend middleware, implementing API rate limiting, error handling, and session state management to help thousands of active users find relevant content. Click the link below to go to the TWR360 homepage where the chatbot widget will be located on the lower right corner:"
        ],
        "link": "NA"
    },
    {
        "title": "Weather Dashboard Application",
        "image": "",
        "demo-image": weatherApp,
        "company": "Personal Project",
        "location": "N/A",
        "date": "February 2026 - March 2026",
        "skills": ["Next.js", "Tailwind CSS", "TypeScript", "OpenWeatherMap API"],
        "highlights": [
            "Real-Time Weather Data",
            "Interactive Dashboard",
            "API Integration"
        ],
        "context": "",
        "description": [
            "Built a weather dashboard application delivering real-time data and forecasts for any location via the OpenWeatherMap API, featuring an interactive dashboard with dynamic visualizations."
        ],
        "link": "https://github.com/jeffreyv101/weather-app"
    },
    {
        "title": "Software Development Club Website",
        "image": sdcLogo,
        "demo-image": sdcDemo,
        "company": "Liberty University",
        "location": "Lynchburg, VA",
        "date": "July 2025 - September 2025",
        "skills": ["React", "React Router", "Vite.js", "Tailwind CSS"],
        "highlights": [
            "Club Information Hub",
            "Event Announcements",
            "Resource Repository"
        ],
        "context": "",
        "description": [
            "Built and launched the club's website as an information hub, covering upcoming events, resources, and member projects."
        ],
        "link": "https://github.com/lusdc/website"
    },
    {
        "title": "Liberty University Facilities Planning & Management Website",
        "image": "",
        "demo-image": "",
        "company": "Liberty University",
        "location": "Lynchburg, VA",
        "date": "April 2025 - May 2025 & September 2025 - May 2026",
        "skills": ["WordPress", "HTML", "CSS"],
        "highlights": [
            "Facilities Information Hub",
            "Planning & Management Tools",
            "Resource Repository"
        ],
        "context": "",
        "description": [
            "Redesigned and launched a unified departmental site for 5+ formerly separate departments, boosting page views by 30% and engagement by 25% while ensuring brand consistency and improving navigation across the Liberty.edu domain. Architected an enterprise marketplace for facilities asset surplus for the university community and the public."
        ],
        "link": "https://www.liberty.edu/facilities-management/"
    },
    {
        "title": "TWR360 RSS.com Podcast Delivery System",
        "skills": ["Python", "AWS EC2"],
        "image": twr360,
        "demo-image": "",
        "company": "Liberty University Software Development Club",
        "location": "Lynchburg, VA",
        "date": "August 2024 - December 2024",
        "highlights": [
            "JSON to XML Feed Converter",
            "Robust Podcast Delivery System",
            "V-Shaped Methodology in Team of 10"
        ],
        "context": "",
        "description": [
            "Led development of a JSON-to-XML feed converter powering a robust internal podcast delivery system for the TWR360 platform, coordinating a 10-engineer team using V-shaped methodology."
        ],
        "link": "NA"
    },
    {
        "title": "JPMorgan Chase Software Engineering Simulation",
        "image": "",
        "demo-image": "",
        "skills": ["Java", "Maven", "Spring", "Kafka", "SQL", "REST API"],
        "highlights": [
            "Event-Driven Streaming Backend",
            "Kafka Message Brokering",
            "In-Memory Persistence Prototyping"
        ],
        "context": "Completed a JPMorgan Chase engineering simulation modeling a risk-sensitive, high-performance banking backend, focusing on streaming data ingestion, microservices communication, and rapid prototyping of reliable services.",
        "description": [
            "Set up and configured a Spring Boot application codebase, establishing the development environment and build pipeline. Implemented event-driven message processing by integrating Apache Kafka as a message broker to handle transactional streams, enabling asynchronous, decoupled workflows. Developed and managed an in-memory H2 database layer to support rapid prototyping of persistence logic and service state without external dependencies."
        ],
        "link": "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/J.P.%20Morgan/R5iK7HMxJGBgaSbvk_J.P.%20Morgan_sZPzENtiAe9DFXqeJ_1692719265228_completion_certificate.pdf"
    }
];
export default projects;