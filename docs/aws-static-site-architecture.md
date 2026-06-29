# AWS Static Site Architecture Diagram

## Recommendation

For internship submissions and future edits, `draw.io` is the best format because it is:

- easy to edit visually
- widely accepted for architecture documentation
- suitable for exporting to PNG, PDF, or SVG for reports and presentations

Use the editable source file here:

- `docs/aws-static-site-architecture.drawio`

Use the preview below for GitHub:

```mermaid
flowchart LR
    user["End User<br/>Browser or Mobile Client"]
    route53["Amazon Route 53<br/>Custom domain DNS<br/>Alias to CloudFront"]
    cloudfront["Amazon CloudFront<br/>Global CDN<br/>HTTPS termination<br/>Edge caching"]
    acm["AWS Certificate Manager (ACM)<br/>TLS certificate attached to CloudFront"]
    oac["Origin Access Control (OAC)<br/>Signed origin requests<br/>Only CloudFront can fetch from S3"]
    s3["Private Amazon S3 Bucket<br/>Static site build artifacts<br/>Block Public Access: ON"]
    bucketPolicy["S3 Bucket Policy<br/>Allows only CloudFront via OAC"]
    cloudwatch["Amazon CloudWatch<br/>Metrics, alarms, dashboards<br/>Monitor CloudFront performance"]
    deploy["Developer or CI/CD Pipeline<br/>Manual upload or automated deployment"]
    build["Frontend build output<br/>npm run build<br/>dist/"]
    iam["IAM User or Role<br/>Least-privilege deployment permissions"]
    invalidation["CloudFront invalidation<br/>Refresh changed files globally"]

    user -->|"DNS lookup"| route53
    route53 -->|"Alias record"| cloudfront
    user -->|"HTTPS request"| cloudfront
    acm -.->|"TLS certificate"| cloudfront
    cloudfront -->|"Cache miss only"| oac
    oac -->|"Signed origin request"| s3
    bucketPolicy -.->|"Allow CloudFront only"| s3
    cloudwatch -.->|"Metrics and alarms"| cloudfront
    deploy -->|"Build and prepare release"| build
    build -->|"Use approved credentials"| iam
    iam -->|"Upload dist/ assets"| s3
    iam -->|"Create cache invalidation"| invalidation
    invalidation -->|"Refresh edge cache"| cloudfront
```

## What makes this version stronger

- It shows the actual user access path through HTTPS and DNS.
- It keeps the S3 bucket private instead of showing direct public access.
- It includes OAC, which is the recommended modern protection model for S3 origins behind CloudFront.
- It shows ACM for HTTPS and Route 53 for custom domain routing.
- It adds CloudWatch monitoring for operational visibility.
- It includes a deployment path with IAM and cache invalidation, which makes the diagram closer to real industry practice.
