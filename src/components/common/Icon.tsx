import { iconSpec, icons, type IconName } from '@/data/icons';

interface IconProps {
  name: IconName;
  size?: number;
  className?: string;
  /** A label makes the icon an image for screen readers; without one it is decoration. */
  label?: string;
}

/** One icon of the site's own set (src/data/icons.ts). It takes its colour from the text around it. */
export function Icon({ name, size = 24, className, label }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${iconSpec.grid} ${iconSpec.grid}`}
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={iconSpec.strokeWidth}
      strokeLinecap={iconSpec.strokeLinecap}
      strokeLinejoin={iconSpec.strokeLinejoin}
      className={className}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
      // The markup is the site's own, from src/data/icons.ts; nothing from outside reaches it.
      dangerouslySetInnerHTML={{ __html: icons[name] }}
    />
  );
}
