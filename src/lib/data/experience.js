import twr360 from '$lib/assets/experience/twr360.png'
import liberty from '$lib/assets/experience/liberty.png'
import genworth from '$lib/assets/experience/genworth.png'
import cloudfit from '$lib/assets/experience/cloudfit.jpeg'

let experience = [
    {
        "title": "Software Development Engineer",
        "image": cloudfit,
        "company": "CloudFit Software",
        "location": "Lynchburg, VA",
        "date": "June 2026 - Present",
        "skills": ["C#/.NET", "Playwright", "SQL Server", "React/Redux", "Azure Bicep"],
        "highlights": [
            "AI-Enabled Compliance Engine",
            "MVC Full-Stack Feature Development",
            "Playwright E2E Testing Structure",
            "Secure Cloud Infrastructure Provisioning"
        ],
        "description": [
            "Established the organization-wide Playwright end-to-end testing structure and authored reference implementations for reusable C# .NET packages across multiple engineering engagements.",
            "Integrated an AI-enabled compliance engine to automate documentation creation and generation for various security standards.",
            "Engineered MVC full-stack features using C#/.NET, SQL Server, and React/Redux, increasing feature velocity by 10%.",
            "Provisioned secure, compliant cloud infrastructure using Azure Bicep (IaC) within a DoD High Impact environment, ensuring high availability, strict access controls, and operational reliability for hundreds of users."
        ]
    },
    {
        "title": "Software Engineer – Web & Automation",
        "image": liberty,
        "company": "Liberty University's Facilities Planning & Management Department",
        "location": "Lynchburg, VA",
        "date": "Apr 2025 - May 2026",
        "skills": ["Python", "Computer Vision", "LLMs", "Web Development"],
        "highlights": [
            "Automated ETL & CV Audit Pipeline",
            "Web Portal Redesign",
            "Process Acceleration"
        ],
        "description": [
            "Built an automated Python ETL and computer-vision audit pipeline utilizing localized LLMs, accelerating vehicle/trailer asset verification cycle times from 10 minutes to ~2 minutes and shrinking project completion time from 12 months to 3 months.",
            "Led the development of a redesigned website for the department, collaborating with the department to gather requirements and ensure the website met their needs and expectations.",
            "Created and implemented an all-new design to unite the 5+ departments that fall under the FPM umbrella, keeping in line with the existing format specifications of the overall Liberty.edu domain.",
            ""
        ]
    },
    {
        "title": "Data Governance & Architecture Intern",
        "image": genworth,
        "company": "Genworth Financial",
        "location": "Richmond, VA",
        "date": "May 2025 - Aug 2025",
        "skills": ["CI/CD", "Docker", "Kubernetes", "Databricks"],
        "highlights": [
            "CI/CD Pipeline Architecture",
            "Databricks FinOps Dashboards",
            "Anomaly Alerting"
        ],
        "description": [
            "Architected automated CI/CD pipelines on GitLab for containerized FastAPI, GraphQL, and Next.js services using Docker and Kubernetes, standardizing build validation and automated testing suites.",
            "Developed FinOps monitoring dashboards within Databricks to track compute cluster utilization, implementing automated alerting rules to identify anomalous usage and optimize infrastructure costs across teams."
        ]
    },
    {
        "title": "Full Stack Developer Intern",
        "image": twr360,
        "company": "Trans World Radio",
        "location": "Cary, NC",
        "date": "May 2024 - Aug 2024",
        "skills": ["JavaScript", "Google Generative AI", "Strapi.js", "Google Cloud"],
        "highlights": [
            "Generative AI Backend Middleware",
            "Front-End Refactor",
            "CMS Integration"
        ],
        "description": [
            "Engineered a production generative AI assistant using the Google Generative AI API and custom backend middleware, implementing API rate limiting, error handling, and session state management for thousands of active users.",
            "Refactored core public web components (including the primary resources and partner outreach portals) using JavaScript, while updating CMS content structures in Strapi.js and integrating with existing backend services hosted on Google Cloud."
        ]
    }
]

export default experience;