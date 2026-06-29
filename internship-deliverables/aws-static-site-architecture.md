# AWS Static Site Architecture Diagram

## Recommendation

For internship submissions and future edits, `draw.io` is the best format because it is:

- easy to edit visually
- widely accepted for architecture documentation
- suitable for exporting to PNG, PDF, or SVG for reports and presentations

Use the editable source file here:

- `docs/aws-static-site-architecture.drawio`

## Implemented In Your AWS Console

The diagram is now aligned to the AWS setup visible in your screenshots:

- S3 bucket: `satyapal-portfolio-internship`
- S3 region: `ap-south-1`
- CloudFront distribution ID: `E3PKQC905HWA6G`
- CloudFront domain: `dsyk180m4cel.cloudfront.net`
- Origin type: Amazon S3
- Origin path pattern: CloudFront -> OAC/private access -> S3 bucket
- Monitoring: CloudFront metrics visible in the monitoring dashboard
- Deployment style: local build uploaded to S3

## Important Architecture Note

Do **not** show the S3 website endpoint as the main delivery path in the final diagram.

Your screenshots show that the S3 website endpoint is returning `403 AccessDenied`, which is consistent with a private-origin design. For this project, the correct architecture story is:

- users access the site through CloudFront
- CloudFront fetches content from the S3 bucket
- S3 stays protected as the origin layer

## Recommended Report Diagram

Use the preview below for GitHub, reports, or quick sharing:

```mermaid
flowchart LR
    user["End User<br/>Browser or Mobile Client"]
    cloudfront["Amazon CloudFront<br/>Distribution: E3PKQC905HWA6G<br/>Domain: dsyk180m4cel.cloudfront.net<br/>Global CDN and HTTPS delivery"]
    oac["Origin Access Control (OAC)<br/>Private access from CloudFront to S3"]
    s3["Amazon S3 Bucket<br/>satyapal-portfolio-internship<br/>Region: ap-south-1<br/>Stores built static assets"]
    origin["S3 Origin Endpoint<br/>satyapal-portfolio-internship.s3.ap-south-1.amazonaws.com"]
    cloudwatch["CloudFront Monitoring<br/>Requests, data transfer, error rate"]
    build["Local React + Vite project<br/>npm run build"]
    upload["Deploy build output to S3<br/>index.html, favicon.svg, and assets/ files"]
    route53["Route 53 (Optional)<br/>Custom domain alias to CloudFront"]
    acm["ACM (Optional for custom domain)<br/>TLS certificate for branded domain"]
    waf["AWS WAF (Recommended)<br/>Edge protection for common web attacks"]
    invalidation["CloudFront Invalidation (Recommended)<br/>Refresh cached files after updates"]
    website["S3 Website Endpoint<br/>Not primary delivery path<br/>Currently returning 403 AccessDenied"]

    user -->|"HTTPS request"| cloudfront
    cloudfront -->|"Cache miss"| oac
    oac -->|"Private origin access"| s3
    origin -.->|"Origin selected in CloudFront"| s3
    cloudwatch -.->|"Metrics and observability"| cloudfront
    build -->|"Create dist/ output"| upload
    upload -->|"Upload build files"| s3
    invalidation -.->|"Refresh edge cache after deploy"| cloudfront
    route53 -.->|"Optional custom DNS"| cloudfront
    acm -.->|"Optional custom-domain TLS"| cloudfront
    waf -.->|"Recommended edge protection"| cloudfront
    website -.->|"Avoid using as primary path in this design"| s3
```

## What Makes This Version Stronger

- It matches your real AWS resources instead of using placeholder names.
- It keeps the main delivery path accurate: `User -> CloudFront -> OAC -> S3`.
- It avoids the common mistake of presenting the S3 website endpoint as the production path when the bucket is being protected.
- It shows monitoring, which makes the diagram stronger for internship evaluation.
- It separates implemented components from optional production-grade additions like Route 53, ACM, WAF, and invalidations.

## Best Final Version For Submission

For your internship report or presentation, I recommend this wording:

- **Implemented architecture:** Amazon CloudFront delivers the website over HTTPS and retrieves static content from the `satyapal-portfolio-internship` S3 bucket through private origin access controls.
- **Monitoring:** CloudFront metrics are used to observe requests, data transfer, and error rates.
- **Recommended extensions:** Route 53, ACM custom-domain setup, AWS WAF, and CloudFront invalidations for cleaner production operations.
