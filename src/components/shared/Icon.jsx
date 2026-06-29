export default function Icon({ name, className = "" }) {
  const baseProps = {
    className,
    viewBox: "0 0 24 24",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    "aria-hidden": "true"
  };

  switch (name) {
    case "s3":
      return (
        <svg {...baseProps}>
          <path d="M12 2L20 6V18L12 22L4 18V6L12 2Z" stroke="currentColor" strokeWidth="1.8" />
          <path d="M4 6L12 10L20 6" stroke="currentColor" strokeWidth="1.8" />
          <path d="M12 10V22" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );
    case "cloudfront":
      return (
        <svg {...baseProps}>
          <path d="M5 14C5 10.6863 7.68629 8 11 8C13.3508 8 15.391 9.35282 16.3726 11.3214C16.8952 11.1141 17.465 11 18.0625 11C20.7899 11 23 13.2101 23 15.9375C23 18.6649 20.7899 20.875 18.0625 20.875H9.5C7.01472 20.875 5 18.8603 5 16.375V14Z" stroke="currentColor" strokeWidth="1.8" />
          <path d="M2 16H7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M1 12H5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M3 20H8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "shield":
      return (
        <svg {...baseProps}>
          <path d="M12 2L20 5V11C20 16.108 16.749 20.581 12 22C7.25103 20.581 4 16.108 4 11V5L12 2Z" stroke="currentColor" strokeWidth="1.8" />
          <path d="M9 12.5L11 14.5L15 10.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "iam":
      return (
        <svg {...baseProps}>
          <circle cx="8" cy="8" r="3" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="16" cy="16" r="3" stroke="currentColor" strokeWidth="1.8" />
          <path d="M10.5 10.5L13.5 13.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M5 19C5.5 16.5 7.5 15 10 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M14 9C16.5 9 18.5 10.5 19 13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "chart":
      return (
        <svg {...baseProps}>
          <path d="M4 20V10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M10 20V4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M16 20V13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M22 20V7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "route":
      return (
        <svg {...baseProps}>
          <path d="M5 7H19" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M9 12H15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M7 17H17" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="5" cy="7" r="2" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="19" cy="17" r="2" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );
    case "certificate":
      return (
        <svg {...baseProps}>
          <rect x="4" y="4" width="16" height="12" rx="2" stroke="currentColor" strokeWidth="1.8" />
          <path d="M9 9H15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M12 16V21" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M9.5 19.5L12 22L14.5 19.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "user":
      return (
        <svg {...baseProps}>
          <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="1.8" />
          <path d="M5 21C5 17.6863 8.13401 15 12 15C15.866 15 19 17.6863 19 21" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "code":
      return (
        <svg {...baseProps}>
          <path d="M8 8L4 12L8 16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M16 8L20 12L16 16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M13.5 5L10.5 19" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "layout":
      return (
        <svg {...baseProps}>
          <rect x="3" y="4" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="1.8" />
          <path d="M3 9H21" stroke="currentColor" strokeWidth="1.8" />
          <path d="M9 9V20" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );
    case "availability":
      return (
        <svg {...baseProps}>
          <path d="M12 3L20 7V17L12 21L4 17V7L12 3Z" stroke="currentColor" strokeWidth="1.8" />
          <path d="M8.5 12L11 14.5L15.5 10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "wallet":
      return (
        <svg {...baseProps}>
          <rect x="3" y="6" width="18" height="12" rx="3" stroke="currentColor" strokeWidth="1.8" />
          <path d="M15 12H21" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="15" cy="12" r="1.5" fill="currentColor" />
        </svg>
      );
    case "lock":
      return (
        <svg {...baseProps}>
          <rect x="5" y="10" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="1.8" />
          <path d="M8 10V7.5C8 5.01472 10.0147 3 12.5 3C14.9853 3 17 5.01472 17 7.5V10" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );
    case "globe":
      return (
        <svg {...baseProps}>
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
          <path d="M3 12H21" stroke="currentColor" strokeWidth="1.8" />
          <path d="M12 3C14.5 5.5 16 8.6 16 12C16 15.4 14.5 18.5 12 21" stroke="currentColor" strokeWidth="1.8" />
          <path d="M12 3C9.5 5.5 8 8.6 8 12C8 15.4 9.5 18.5 12 21" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );
    case "scale":
      return (
        <svg {...baseProps}>
          <path d="M12 4V20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M6 8H18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M7 8L4 13H10L7 8Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M17 8L14 13H20L17 8Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        </svg>
      );
    case "rocket":
      return (
        <svg {...baseProps}>
          <path d="M14 4C17.5 4.5 20 7 20 10.5C20 14 17 18 12 20C7 18 4 14 4 10.5C4 7 6.5 4.5 10 4L12 2L14 4Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <circle cx="12" cy="10" r="2" stroke="currentColor" strokeWidth="1.8" />
          <path d="M9 16L7 20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M15 16L17 20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "check":
      return (
        <svg {...baseProps}>
          <path d="M5 12L10 17L19 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "moon":
      return (
        <svg {...baseProps}>
          <path d="M18 14.5C17.2 14.9 16.3 15.1 15.4 15.1C11.8 15.1 8.9 12.2 8.9 8.6C8.9 7.7 9.1 6.8 9.5 6C6.2 6.7 3.8 9.6 3.8 13.1C3.8 17.1 7 20.3 11 20.3C14.5 20.3 17.4 17.9 18 14.5Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        </svg>
      );
    case "sun":
      return (
        <svg {...baseProps}>
          <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
          <path d="M12 2V5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M12 19V22" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M2 12H5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M19 12H22" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M4.9 4.9L7.02 7.02" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M16.98 16.98L19.1 19.1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M4.9 19.1L7.02 16.98" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M16.98 7.02L19.1 4.9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "menu":
      return (
        <svg {...baseProps}>
          <path d="M4 7H20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M4 12H20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M4 17H20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "close":
      return (
        <svg {...baseProps}>
          <path d="M6 6L18 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M18 6L6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "arrow-up":
      return (
        <svg {...baseProps}>
          <path d="M12 19V5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M6 11L12 5L18 11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "github":
      return (
        <svg {...baseProps}>
          <path d="M12 2C6.477 2 2 6.588 2 12.247C2 16.774 4.865 20.612 8.839 21.968C9.339 22.064 9.521 21.747 9.521 21.476V19.717C6.738 20.343 6.154 18.503 6.154 18.503C5.699 17.316 5.043 17.001 5.043 17.001C4.135 16.36 5.112 16.373 5.112 16.373C6.116 16.447 6.645 17.425 6.645 17.425C7.537 19.008 8.986 18.551 9.557 18.279C9.648 17.617 9.907 17.165 10.194 16.906C7.973 16.645 5.638 15.748 5.638 11.739C5.638 10.596 6.032 9.662 6.678 8.927C6.573 8.666 6.232 7.604 6.777 6.166C6.777 6.166 7.62 5.887 9.511 7.199C10.313 6.969 11.173 6.853 12.032 6.849C12.891 6.853 13.752 6.969 14.555 7.199C16.444 5.887 17.286 6.166 17.286 6.166C17.832 7.604 17.49 8.666 17.386 8.927C18.034 9.662 18.425 10.596 18.425 11.739C18.425 15.758 16.085 16.642 13.858 16.898C14.218 17.223 14.539 17.861 14.539 18.84V21.476C14.539 21.749 14.72 22.069 15.227 21.968C19.199 20.61 22 16.772 22 12.247C22 6.588 17.523 2 12 2Z" fill="currentColor" />
        </svg>
      );
    case "linkedin":
      return (
        <svg {...baseProps}>
          <rect x="4" y="9" width="4" height="11" rx="1" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="6" cy="5.5" r="1.5" stroke="currentColor" strokeWidth="1.8" />
          <path d="M12 20V13C12 11.3431 13.3431 10 15 10C16.6569 10 18 11.3431 18 13V20" stroke="currentColor" strokeWidth="1.8" />
          <path d="M12 14H12.01" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "mail":
      return (
        <svg {...baseProps}>
          <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.8" />
          <path d="M4 7L12 13L20 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    default:
      return (
        <svg {...baseProps}>
          <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );
  }
}
