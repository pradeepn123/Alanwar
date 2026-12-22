import type { ReactNode } from 'react';

type SectionHeadProps = {
  eyebrow: ReactNode;
  title: ReactNode;
  text?: ReactNode;
  action?: ReactNode;
  centered?: boolean;
};

export function SectionHead({ eyebrow, title, text, action, centered }: SectionHeadProps) {
  return (
    <div className={`section-head reveal${centered ? ' section-head--center' : ''}`}>
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
        {text && <p>{text}</p>}
      </div>
      {action}
    </div>
  );
}
