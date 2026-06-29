# AWS Static Website Deployment Showcase

This project is a React + Vite frontend that explains and demonstrates how to deploy a static website on AWS using Amazon S3, CloudFront, Origin Access Control (OAC), Route 53, IAM, CloudWatch, and AWS Certificate Manager.

It is designed as both a polished portfolio project and a cloud architecture showcase. The site combines a modern frontend experience with a practical AWS deployment story that is easy to present during interviews, project reviews, and technical discussions.

## Project Preview

![Homepage preview](docs/images/homepage-preview.png)

## Overview

The website presents a secure static hosting architecture where:

- React is used to build the frontend
- Vite is used for fast local development and production builds
- Amazon S3 stores the static build files
- CloudFront distributes the content globally
- OAC protects the S3 origin from direct public access
- ACM enables HTTPS delivery
- Route 53 can be used for custom domain routing

## Current AWS Resources

These values are based on the AWS console setup used for this project:

- S3 bucket: `satyapal-portfolio-internship`
- S3 region: `ap-south-1`
- CloudFront distribution ID: `E3PKQC905HWA6G`
- CloudFront domain from console: `dsyk180m4cel.cloudfront.net`
- Origin model: Amazon S3 origin behind CloudFront
- Monitoring: CloudFront request, transfer, and error-rate metrics

## Deployment Status

The project has been uploaded to S3 and a CloudFront distribution has been created. The verified architecture path for this project is:

`User -> CloudFront -> OAC/private origin access -> S3`

Important notes from the current setup:

- The S3 website endpoint is not the intended public entry point for this architecture.
- The S3 website endpoint currently returns `403 AccessDenied`, which is expected when the bucket is kept protected for a CloudFront-led design.
- The CloudFront domain shown in the AWS console should be used as the public delivery path after propagation and final validation.

## Key Features

- Responsive single-page React application
- Smooth scrolling navigation between sections
- Animated hero and storytelling sections
- AWS services explanation cards
- Architecture flow and deployment timeline
- Security, performance, and testing sections
- FAQ and contact form UI
- Developer profile section
- Custom 404 page
- Light and dark theme support

## AWS Services Covered

- Amazon S3
- Amazon CloudFront
- Origin Access Control (OAC)
- IAM
- CloudWatch
- Route 53
- AWS Certificate Manager (ACM)

## Tech Stack

- React 18
- React Router DOM
- Vite
- JavaScript (ES modules)
- CSS

## Local Development

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Project Structure

```text
web/
|-- public/
|   |-- favicon.svg
|-- src/
|   |-- assets/
|   |   |-- images/
|   |-- components/
|   |   |-- layout/
|   |   |-- sections/
|   |   |-- shared/
|   |-- hooks/
|   |-- pages/
|   |-- styles/
|   |-- utils/
|   |-- App.jsx
|   |-- main.jsx
|-- index.html
|-- package.json
|-- vite.config.js
```

## Main Sections in the Website

- Hero section
- Project overview
- AWS services
- Architecture flow
- Feature highlights
- Deployment timeline
- Security practices
- Performance metrics
- Testing summary
- Future enhancements
- Developer profile
- FAQ
- Contact form

## Deployment Notes

This project is intended for static deployment on AWS.

Recommended deployment flow for this repository:

1. Run `npm run build`
2. Upload the generated `dist/` files to an S3 bucket
3. Configure CloudFront to use the S3 bucket regional origin endpoint
4. Enable private S3 access from CloudFront through OAC
5. Set the default root object to `index.html`
6. Add SPA-friendly error handling if client-side routes are used
7. Create a CloudFront invalidation after updates
8. Attach an ACM certificate if a custom domain is used
9. Optionally connect a custom domain with Route 53

## Deployment Troubleshooting

- `403 Forbidden` from the S3 website endpoint usually means the bucket is private, which is normal in an OAC-based setup.
- If a CloudFront domain does not open immediately, allow time for propagation and then re-check the distribution status and copied domain value.
- For React-style deep links, configure CloudFront error handling so unknown paths fall back to `index.html`.

## Architecture Diagram

The project now includes an internship-ready architecture diagram in both editable and GitHub-friendly formats:

- Editable `draw.io` source: `docs/aws-static-site-architecture.drawio`
- Markdown preview with Mermaid: `docs/aws-static-site-architecture.md`

## Internship Deliverables

- Deliverables folder: `internship-deliverables/`
- Deliverables summary: `internship-deliverables/deliverables.md`
- Deployment documentation: `internship-deliverables/deployment-documentation.md`
- AWS screenshots: `internship-deliverables/screenshots.md`
- Architecture diagram: `internship-deliverables/aws-static-site-architecture.drawio`
- GitHub repository: [satyapal-19/aws-static-website-deployment-showcase](https://github.com/satyapal-19/aws-static-website-deployment-showcase)

## Repository

- GitHub repository: [satyapal-19/aws-static-website-deployment-showcase](https://github.com/satyapal-19/aws-static-website-deployment-showcase)

## Why This Project Is Useful

This project is helpful for:

- cloud deployment demonstrations
- student portfolios
- internship presentations
- frontend + AWS learning
- explaining static hosting architecture in interviews

## Author

**Satyapal Gaikwad**

- B.Tech in Computer Science and Engineering, Walchand College of Engineering, Sangli
- Frontend, systems, cloud, and cybersecurity-focused developer

## License

This project is for educational and portfolio use.
