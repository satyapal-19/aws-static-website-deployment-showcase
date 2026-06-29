export const navItems = [
  { id: "about", label: "Overview" },
  { id: "services", label: "AWS Services" },
  { id: "architecture", label: "Architecture" },
  { id: "security", label: "Security" },
  { id: "developer", label: "Developer" },
  { id: "faq", label: "FAQ" },
  { id: "contact", label: "Contact" }
];

export const projectCards = [
  {
    title: "Project Overview",
    description:
      "A secure static delivery pattern that pairs a private S3 origin with CloudFront so a React website can scale globally without sacrificing control."
  },
  {
    title: "Objectives",
    description:
      "Deliver fast content, keep origin assets protected, enable HTTPS by default, and show a deployment workflow that is easy to explain in interviews and evaluations."
  },
  {
    title: "Why S3?",
    description:
      "Amazon S3 provides durable object storage, predictable hosting economics, and a clean build artifact model for frontend teams shipping static bundles."
  },
  {
    title: "Why CloudFront?",
    description:
      "CloudFront caches assets close to users, improves latency, terminates HTTPS, and centralizes edge delivery, logging, and domain configuration."
  },
  {
    title: "Benefits",
    description:
      "This approach is low cost, highly available, globally distributed, infrastructure-friendly, and straightforward to automate with CI/CD later."
  },
  {
    title: "Business Use Cases",
    description:
      "Portfolio sites, landing pages, documentation portals, campaign microsites, SaaS marketing sites, and developer knowledge bases all fit this model well."
  }
];

export const targetUsers = ["Internship Evaluators", "Students", "Frontend Developers", "Cloud Learners", "Startups"];

export const awsServices = [
  {
    icon: "s3",
    title: "Amazon S3",
    description: "Stores the static build output with durable object storage and clean versioned asset management.",
    benefits: ["Highly durable storage", "Low-cost static origin", "Simple deployment model"]
  },
  {
    icon: "cloudfront",
    title: "Amazon CloudFront",
    description: "Distributes content globally with edge caching, HTTPS delivery, and better first-byte performance.",
    benefits: ["Global CDN reach", "Edge caching", "HTTPS termination"]
  },
  {
    icon: "shield",
    title: "Origin Access Control",
    description: "Restricts bucket access so only CloudFront can fetch origin files, keeping direct bucket access private.",
    benefits: ["Private origin access", "Policy-based protection", "Modern S3 origin hardening"]
  },
  {
    icon: "iam",
    title: "IAM",
    description: "Defines least-privilege permissions for deployment, monitoring, and operational access across the workflow.",
    benefits: ["Granular roles", "Least privilege", "Auditable access"]
  },
  {
    icon: "chart",
    title: "CloudWatch",
    description: "Observes performance, availability, and traffic behavior so the distribution can be tuned with confidence.",
    benefits: ["Operational visibility", "Alert-friendly metrics", "Troubleshooting support"]
  },
  {
    icon: "route",
    title: "Route53",
    description: "Connects branded domains to the CloudFront distribution with reliable DNS resolution and traffic routing.",
    benefits: ["Custom domain support", "Managed DNS", "Production-ready routing"]
  },
  {
    icon: "certificate",
    title: "AWS Certificate Manager",
    description: "Issues and manages TLS certificates so HTTPS can be enabled cleanly at the CloudFront edge.",
    benefits: ["Managed SSL/TLS", "Automatic renewal", "Secure delivery"]
  }
];

export const architectureFlow = [
  {
    icon: "user",
    title: "End User",
    description: "Visitors request the site from anywhere in the world using a browser on desktop or mobile."
  },
  {
    icon: "cloudfront",
    title: "CloudFront CDN",
    description: "Edge locations cache and serve static assets with low latency and HTTPS enabled."
  },
  {
    icon: "shield",
    title: "Origin Access Control",
    description: "Signed origin requests ensure only the distribution can pull content from the S3 bucket."
  },
  {
    icon: "s3",
    title: "Amazon S3 Bucket",
    description: "The bucket stores the deployed build output and acts as the private origin for the distribution."
  },
  {
    icon: "code",
    title: "Static Website Files",
    description: "HTML, CSS, JavaScript, images, and SVG assets are versioned as frontend build artifacts."
  }
];

export const features = [
  {
    icon: "layout",
    title: "Responsive",
    description: "The UI adapts across desktop, laptop, tablet, and mobile without layout breaks or hidden content."
  },
  {
    icon: "shield",
    title: "Secure",
    description: "A private S3 origin, OAC, TLS, and IAM policies reduce accidental exposure and tighten access."
  },
  {
    icon: "availability",
    title: "Highly Available",
    description: "Edge delivery and durable storage combine to keep the site consistently accessible."
  },
  {
    icon: "wallet",
    title: "Low Cost",
    description: "Static hosting avoids unnecessary compute and keeps the deployment model simple and efficient."
  },
  {
    icon: "lock",
    title: "HTTPS",
    description: "CloudFront and ACM enable trusted encrypted delivery from browser to edge."
  },
  {
    icon: "globe",
    title: "Global CDN",
    description: "Caching at edge locations reduces latency for users in multiple regions."
  },
  {
    icon: "chart",
    title: "Monitoring",
    description: "CloudWatch metrics and access visibility help validate performance after launch."
  },
  {
    icon: "scale",
    title: "Scalable",
    description: "As traffic grows, the architecture absorbs demand without redesigning the application."
  },
  {
    icon: "rocket",
    title: "Fast Deployment",
    description: "Build artifacts can be uploaded quickly and invalidated globally in a predictable flow."
  }
];

export const timelineSteps = [
  "Create the S3 bucket",
  "Upload the static website build",
  "Enable static website hosting behavior",
  "Configure Origin Access Control",
  "Create the CloudFront distribution",
  "Enable HTTPS with ACM",
  "Deploy and validate globally"
];

export const securityPoints = [
  {
    icon: "shield",
    title: "Private Bucket",
    description: "Block direct public access and keep the bucket available only through the controlled CDN path."
  },
  {
    icon: "lock",
    title: "HTTPS Everywhere",
    description: "Use TLS certificates and redirect HTTP traffic so every browser session is encrypted."
  },
  {
    icon: "iam",
    title: "IAM Controls",
    description: "Restrict deployment and maintenance actions to trusted roles with explicit permissions."
  },
  {
    icon: "shield",
    title: "OAC Protection",
    description: "Bind CloudFront to the origin with signed requests instead of exposing the bucket publicly."
  },
  {
    icon: "certificate",
    title: "Encryption",
    description: "Protect data in transit while S3 and AWS-managed controls preserve origin integrity."
  },
  {
    icon: "check",
    title: "Least Privilege",
    description: "Every policy focuses on minimum necessary access, which lowers operational risk over time."
  }
];

export const performanceMetrics = [
  { value: 99.9, suffix: "%", label: "Availability", description: "Highly reliable static delivery with resilient cloud infrastructure." },
  { value: 2, prefix: "<", suffix: " sec", label: "Website Load Time", description: "Edge caching shortens perceived load time for global users." },
  { value: 100, suffix: "%", label: "HTTPS Coverage", description: "Every request can be forced through encrypted delivery." },
  { value: 80, suffix: "%", label: "Cache Hit Ratio", description: "Popular assets stay close to end users through CDN edge caching." }
];

export const testingRows = [
  { test: "Website Loading", status: "Pass", notes: "Homepage assets load quickly with progressive section reveals." },
  { test: "HTTPS", status: "Pass", notes: "CloudFront + ACM enable secure browser sessions." },
  { test: "Responsive Design", status: "Pass", notes: "Layouts remain intact across mobile, tablet, laptop, and desktop." },
  { test: "Caching", status: "Pass", notes: "Static assets are optimized for repeat delivery from CDN edge locations." },
  { test: "404 Page", status: "Pass", notes: "Fallback routing provides a branded recovery path back to the homepage." },
  { test: "CloudFront Delivery", status: "Pass", notes: "Content is served through the distribution rather than direct bucket access." },
  { test: "Security Posture", status: "Pass", notes: "Private origin patterns and IAM principles are applied consistently." },
  { test: "Monitoring", status: "Pass", notes: "Operational metrics are accounted for in the architecture story." }
];

export const enhancements = [
  "GitHub Actions",
  "AWS Lambda",
  "API Gateway",
  "AWS WAF",
  "CloudTrail",
  "Terraform",
  "CloudFormation",
  "Multi-Region Delivery",
  "CI/CD Pipelines"
];

export const faqItems = [
  {
    question: "Why use S3 with CloudFront instead of only S3 static hosting?",
    answer:
      "CloudFront adds HTTPS, edge caching, custom domain flexibility, and a safer private origin model through OAC, which makes the deployment more production-ready."
  },
  {
    question: "What does Origin Access Control improve?",
    answer:
      "OAC keeps the bucket private by allowing only CloudFront to request objects, reducing the risk of bypassing the CDN and exposing origin files directly."
  },
  {
    question: "Is this architecture suitable for React applications?",
    answer:
      "Yes. A built React app is just static assets, so S3 and CloudFront are a strong fit for fast delivery with minimal infrastructure complexity."
  },
  {
    question: "How is HTTPS enabled in this setup?",
    answer:
      "AWS Certificate Manager provides the TLS certificate and CloudFront attaches it to the distribution so browsers can access the website securely."
  },
  {
    question: "How does caching help performance?",
    answer:
      "CloudFront stores frequently requested files at edge locations, reducing latency and origin requests for users in different regions."
  },
  {
    question: "Can this deployment support a custom domain?",
    answer:
      "Yes. Route53 can route a custom domain to the CloudFront distribution, while ACM handles certificate management for secure access."
  },
  {
    question: "What is the main cost advantage of this approach?",
    answer:
      "Static hosting avoids always-on compute, which keeps the operational footprint lightweight and cost-effective for many frontend workloads."
  },
  {
    question: "How can updates be deployed quickly?",
    answer:
      "Upload the new build artifacts to S3 and invalidate or version cacheable assets through CloudFront so users receive fresh content cleanly."
  },
  {
    question: "What monitoring signals matter most here?",
    answer:
      "Latency, error rates, cache hit ratio, and request volume are especially helpful for understanding real-world performance after deployment."
  },
  {
    question: "How can this architecture grow in the future?",
    answer:
      "It can be extended with CI/CD, WAF, API integrations, Lambda functions, infrastructure as code, and multi-region delivery patterns."
  }
];

export const developerProfile = {
  name: "Satyapal Gaikwad",
  education: "B.Tech in Computer Science & Engineering, Walchand College of Engineering, Sangli",
  cgpa: "CGPA: 8.54",
  experience: "Cybersecurity Intern at CDAC, Noida (Remote)",
  summary:
    "A frontend and systems-focused builder who pairs cloud deployment knowledge with cybersecurity awareness, practical debugging, and polished user experiences.",
  securityHighlights: [
    "Network monitoring using Security Onion",
    "Log analysis with Elastic Agent",
    "Protocol visibility through Zeek and Suricata",
    "Dashboard-driven investigation in Kibana"
  ],
  skills: [
    "C++",
    "JavaScript",
    "React",
    "Node.js",
    "Express",
    "MongoDB",
    "MySQL",
    "HTML",
    "CSS",
    "Data Structures & Algorithms",
    "Operating Systems",
    "Computer Networks"
  ],
  stats: [
    { label: "DSA & CodeChef", value: "300+" },
    { label: "JEE Main Percentile", value: "96.75" },
    { label: "MHT-CET Percentile", value: "97.47" },
    { label: "Remote Internship", value: "1" }
  ],
  projects: [
    {
      title: "Warehouse Inventory Management System",
      stack: "C++, OOP, STL",
      description: "A structured desktop-style inventory workflow focused on data organization and efficient core logic."
    },
    {
      title: "VideoTube",
      stack: "React, Node.js, Express, MongoDB",
      description: "A full-stack media platform exploring content flows, UI state, and backend integration patterns."
    },
    {
      title: "AWS Static Website Deployment",
      stack: "AWS, React, CloudFront, S3",
      description: "This current project demonstrates secure frontend delivery using modern cloud architecture."
    }
  ],
  achievements: [
    "300+ DSA & CodeChef problems solved",
    "JEE Main 96.75 percentile",
    "MHT-CET 97.47 percentile",
    "Qualified JEE Advanced",
    "Cybersecurity Internship at CDAC"
  ]
};
