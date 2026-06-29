# AWS Deployment Screenshots

This page collects the main AWS console and deployment validation screenshots used for the internship submission.

## 1. S3 Upload Success

![S3 upload success](images/aws-console/s3-upload-success.png)

Shows the frontend build files uploaded successfully into the S3 bucket.

## 2. CloudFront Origin Configuration

![CloudFront origin configuration](images/aws-console/cloudfront-origin-config.png)

Shows CloudFront configured with Amazon S3 as the origin and private S3 access enabled for CloudFront.

## 3. CloudFront Security / WAF Step

![CloudFront security and WAF](images/aws-console/cloudfront-security-waf.png)

Shows the security stage during CloudFront distribution setup.

## 4. CloudFront Distribution Created

![CloudFront distribution created](images/aws-console/cloudfront-distribution-created.png)

Shows the created CloudFront distribution and the generated distribution domain.

## 5. CloudFront Monitoring

![CloudFront monitoring](images/aws-console/cloudfront-monitoring.png)

Shows request, transfer, and error-rate monitoring metrics from CloudFront.

## 6. S3 Block Public Access Review

![S3 block public access](images/aws-console/s3-block-public-access.png)

Shows the S3 block public access configuration page used as part of the secure-origin review.

## 7. S3 Website Endpoint Validation

![S3 website endpoint 403](images/aws-console/s3-website-403.png)

Shows the `403 Forbidden` response from the S3 website endpoint, which supports the documentation note that the S3 website endpoint is not the intended public access path for the CloudFront-led architecture.
