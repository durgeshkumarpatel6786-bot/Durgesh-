import React from 'react';

interface BrandLogoProps {
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ className = 'w-7 h-7' }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect width="64" height="64" rx="16" fill="#0B57D0" />
    <path
      d="M22 25H16C14.8954 25 14 25.8954 14 27V37C14 38.1046 14.8954 39 16 39H22L32 47V17L22 25Z"
      fill="#FFFFFF"
    />
    <path
      d="M39 24.5C41.8 26.8 43.2 29.3 43.2 32C43.2 34.7 41.8 37.2 39 39.5"
      stroke="#FFFFFF"
      strokeWidth="3.6"
      strokeLinecap="round"
    />
    <path
      d="M44.8 18.8C49.1 22.4 51.2 26.8 51.2 32C51.2 37.2 49.1 41.6 44.8 45.2"
      stroke="#FFFFFF"
      strokeWidth="3.6"
      strokeLinecap="round"
      opacity="0.78"
    />
  </svg>
);
