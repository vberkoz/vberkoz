#!/usr/bin/env bash
set -euo pipefail

PROFILE="${AWS_PROFILE:-basil}"
REGION="${AWS_REGION:-us-east-1}"
DOMAIN_NAME="${DOMAIN_NAME:-vberkoz.com}"
DIST_DIR="${DIST_DIR:-dist}"
PRODUCTION_DISTRIBUTION_ID="${PRODUCTION_DISTRIBUTION_ID:-}"
PRODUCTION_BUCKET_NAME="${PRODUCTION_BUCKET_NAME:-}"

npm run build

resolve_distribution_id() {
  if [[ -n "${PRODUCTION_DISTRIBUTION_ID}" ]]; then
    printf '%s\n' "${PRODUCTION_DISTRIBUTION_ID}"
    return
  fi

  aws cloudfront list-distributions \
    --query "DistributionList.Items[?Aliases.Quantity > \`0\` && contains(Aliases.Items, '${DOMAIN_NAME}')].Id | [0]" \
    --output text \
    --profile "${PROFILE}" \
    --region "${REGION}"
}

resolve_bucket_name_from_distribution() {
  local distribution_id="$1"
  local origin_domain

  if [[ -n "${PRODUCTION_BUCKET_NAME}" ]]; then
    printf '%s\n' "${PRODUCTION_BUCKET_NAME}"
    return
  fi

  origin_domain="$(
    aws cloudfront get-distribution-config \
      --id "${distribution_id}" \
      --query "DistributionConfig.Origins.Items[0].DomainName" \
      --output text \
      --profile "${PROFILE}" \
      --region "${REGION}"
  )"

  case "${origin_domain}" in
    *.s3."${REGION}".amazonaws.com)
      printf '%s\n' "${origin_domain%.s3.${REGION}.amazonaws.com}"
      ;;
    *.s3.amazonaws.com)
      printf '%s\n' "${origin_domain%.s3.amazonaws.com}"
      ;;
    *)
      echo "Unsupported production origin domain: ${origin_domain}" >&2
      echo "Set PRODUCTION_BUCKET_NAME explicitly if the production distribution uses a non-standard S3 origin." >&2
      exit 1
      ;;
  esac
}

DISTRIBUTION_ID="$(resolve_distribution_id)"
if [[ -z "${DISTRIBUTION_ID}" || "${DISTRIBUTION_ID}" == "None" ]]; then
  echo "Could not resolve a CloudFront distribution for ${DOMAIN_NAME}." >&2
  echo "Set PRODUCTION_DISTRIBUTION_ID explicitly or verify the alias exists in CloudFront." >&2
  exit 1
fi

BUCKET_NAME="$(resolve_bucket_name_from_distribution "${DISTRIBUTION_ID}")"

echo "Deploying ${DIST_DIR} to s3://${BUCKET_NAME} and invalidating CloudFront distribution ${DISTRIBUTION_ID} for ${DOMAIN_NAME}"

aws s3 sync "${DIST_DIR}" "s3://${BUCKET_NAME}" --delete --profile "${PROFILE}" --region "${REGION}"

aws cloudfront create-invalidation \
  --distribution-id "${DISTRIBUTION_ID}" \
  --paths "/*" \
  --profile "${PROFILE}" \
  --region "${REGION}"
