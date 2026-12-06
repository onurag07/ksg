import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

export function ArrowRightIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
    </svg>
  );
}

export function MenuIcon({ size = 20, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true" {...props}>
      <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function CloseIcon({ size = 20, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true" {...props}>
      <path strokeLinecap="round" d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

export function ChevronDownIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="m6 9 6 6 6-6" />
    </svg>
  );
}

export function CheckIcon({ size = 16, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} aria-hidden="true" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="m5 13 4 4L19 7" />
    </svg>
  );
}

export function YouTubeIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true" {...props}>
      <rect x="2.5" y="5" width="19" height="14" rx="4" />
      <path fill="currentColor" stroke="none" d="M10 9.2 15.6 12 10 14.8V9.2Z" />
    </svg>
  );
}

export function TelegramIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 4 3 11.2l6.2 2.2L18 7.5l-6.6 6.8-.3 4.7 3.5-3.3 4.3 2.8L21 4Z" />
    </svg>
  );
}

export function InstagramIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function FacebookIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path fill="currentColor" d="M13.8 21v-7.7h2.6l.4-3h-3V8.4c0-.9.2-1.5 1.5-1.5h1.6V4.2c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H8v3h2.7V21h3.1Z" />
    </svg>
  );
}

export function XIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path fill="currentColor" d="M18.244 3h2.987l-6.525 7.458L22.38 21h-6.01l-4.706-6.153L6.28 21H3.29l6.98-7.977L2.905 3h6.162l4.254 5.623L18.244 3Zm-1.048 16.174h1.655L8.168 4.73H6.392l10.804 14.444Z" />
    </svg>
  );
}

export function LinkedInIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="3.5" />
      <circle cx="7.5" cy="7.6" r="1.15" fill="currentColor" stroke="none" />
      <path strokeLinecap="round" strokeWidth={2} d="M7.5 10.6v5.9" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.2 16.5v-5.9m0 1.7c.4-1.1 1.3-1.7 2.4-1.7 1.5 0 2.6 1 2.6 2.8v3.1" />
    </svg>
  );
}

export function WhatsAppChannelIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5.5" />
      <circle cx="15.7" cy="12" r="1.4" fill="currentColor" stroke="none" />
      <path strokeLinecap="round" d="M12.7 9.2a4 4 0 0 0 0 5.6" />
      <path strokeLinecap="round" d="M9.9 6.7a7.5 7.5 0 0 0 0 10.6" />
    </svg>
  );
}

export function WhatsAppChatIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3a8.8 8.8 0 0 0-7.6 13.2L3.2 20.8l4.7-1.2A8.8 8.8 0 1 0 12 3Z" />
      <path
        fill="currentColor"
        stroke="none"
        d="M9.7 7.9 10.9 9.5c.2.3.2.7-.1 1l-.7.7c.5.9 1.8 2.2 2.7 2.7l.7-.7c.3-.3.7-.3 1-.1l1.6 1.2c.3.3.3.8 0 1.1l-.7.7c-.8.7-2 .9-3.1.4-2.3-1.1-3.7-2.5-4.8-4.8-.5-1.1-.3-2.3.4-3.1l.7-.7c.3-.3.8-.3 1.1 0Z"
      />
    </svg>
  );
}
