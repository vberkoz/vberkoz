#!/usr/bin/env bash
set -euo pipefail

PROFILE="${AWS_PROFILE:-basil}"
REGION="${AWS_REGION:-us-east-1}"
STACK_NAME="${STACK_NAME:-vberkoz}"
DOMAIN_NAME="${DOMAIN_NAME:-vberkoz.com}"
TEMPLATE_FILE="${TEMPLATE_FILE:-infra/cloudformation/site.yaml}"
DIST_DIR="${DIST_DIR:-dist}"

npm run build

HOSTED_ZONE_ID="$(
  aws route53 list-hosted-zones-by-name \
    --dns-name "${DOMAIN_NAME}" \
    --query "HostedZones[0].Id" \
    --output text \
    --profile "${PROFILE}"
)"
HOSTED_ZONE_ID="${HOSTED_ZONE_ID#/hostedzone/}"

aws cloudformation deploy \
  --stack-name "${STACK_NAME}" \
  --template-file "${TEMPLATE_FILE}" \
  --parameter-overrides \
    DomainName="${DOMAIN_NAME}" \
    HostedZoneId="${HOSTED_ZONE_ID}" \
  --profile "${PROFILE}" \
  --region "${REGION}"

BUCKET_NAME="$(
  aws cloudformation describe-stacks \
    --stack-name "${STACK_NAME}" \
    --query "Stacks[0].Outputs[?OutputKey=='BucketName'].OutputValue | [0]" \
    --output text \
    --profile "${PROFILE}" \
    --region "${REGION}"
)"

DISTRIBUTION_ID="$(
  aws cloudformation describe-stacks \
    --stack-name "${STACK_NAME}" \
    --query "Stacks[0].Outputs[?OutputKey=='DistributionId'].OutputValue | [0]" \
    --output text \
    --profile "${PROFILE}" \
    --region "${REGION}"
)"

aws s3 sync "${DIST_DIR}" "s3://${BUCKET_NAME}" --delete --profile "${PROFILE}" --region "${REGION}"

aws cloudfront create-invalidation \
  --distribution-id "${DISTRIBUTION_ID}" \
  --paths "/*" \
  --profile "${PROFILE}" \
  --region "${REGION}"
