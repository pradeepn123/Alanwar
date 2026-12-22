type IconProps = { name: string; variant?: 'solid' | 'regular' | 'brands'; className?: string };

export function Icon({ name, variant = 'solid', className }: IconProps) {
  return <i className={`fa-${variant} fa-${name}${className ? ` ${className}` : ''}`} aria-hidden="true" />;
}
