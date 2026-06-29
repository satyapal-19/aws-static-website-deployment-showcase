# AWS Deployment Documentation

## Project

AWS Static Website Deployment Showcase

This project demonstrates deployment of a React + Vite static frontend using Amazon S3 and Amazon CloudFront, with private-origin access and operational monitoring.

## AWS Resources Used

- S3 bucket: `satyapal-portfolio-internship`
- Region: `ap-south-1`
- CloudFront distribution ID: `E3PKQC905HWA6G`
- CloudFront domain shown in console: `dsyk180m4cel.cloudfront.net`

## Deployment Steps Performed

1. Built the frontend locally using:

```bash
npm install
npm run build
```

2. Uploaded the generated `dist/` files to the S3 bucket.
3. Created a CloudFront distribution with Amazon S3 as the origin.
4. Enabled private access from CloudFront to S3 through the recommended origin access model.
5. Reviewed security-related settings during distribution setup.
6. Verified CloudFront monitoring metrics in the AWS console.

## Architecture Path

The intended production access flow is:

`End User -> CloudFront -> Private S3 Origin`

This means:

- users should access the website through CloudFront
- S3 acts as the origin storage layer
- the S3 website endpoint is not the preferred public path in this design

## Security Notes

- S3 block public access settings were configured and reviewed
- CloudFront was configured to access the S3 origin instead of exposing the bucket directly
- AWS WAF was visible during CloudFront setup as an optional protection layer

## Monitoring Notes

CloudFront monitoring screenshots show:

- request count
- bytes downloaded
- error-rate visibility

This supports the observability part of the deployment story for the internship submission.

## Current Validation Status

### GitHub Repository

- Available and published

### Architecture Diagram

- Available in editable and Markdown formats

### Deployment Documentation

- Available in this file

### Screenshots

- Available in `docs/screenshots.md`

### Live Website URL

Intended live URL from the CloudFront console:

- `https://dsyk180m4cel.cloudfront.net`

Observed status during validation on June 29, 2026:

- the S3 website endpoint returned `403 Forbidden`
- the CloudFront domain shown in the screenshot did not resolve during local verification

Because of that, the live URL is documented here, but it should be rechecked in AWS before final internship submission.

## Recommended Final Fix Checklist

To fully close the live deployment deliverable, verify these items in AWS:

1. Confirm the exact CloudFront domain name was copied correctly from the distribution details page.
2. Confirm the distribution status is fully deployed.
3. Set the default root object to `index.html`.
4. If SPA routing is required, configure CloudFront custom error handling so unknown paths return `index.html`.
5. Create a CloudFront invalidation after uploading the latest build.
6. Re-test the CloudFront URL after propagation.
