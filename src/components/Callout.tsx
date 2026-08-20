import React from 'react';
import { Info, Lightbulb, AlertTriangle, AlertCircle } from 'lucide-react';

interface CalloutProps {
  type: 'note' | 'tip' | 'important' | 'warning';
  title: string;
  message: string;
}

export function Callout({ type, title, message }: CalloutProps) {
  const getStyles = () => {
    switch (type) {
      case 'tip':
        return {
          container: 'border-emerald-200 bg-emerald-50/60 text-emerald-950',
          icon: <Lightbulb className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />,
          titleColor: 'text-emerald-900',
        };
      case 'important':
        return {
          container: 'border-purple-200 bg-purple-50/60 text-purple-950',
          icon: <AlertCircle className="h-4 w-4 text-purple-600 shrink-0 mt-0.5" />,
          titleColor: 'text-purple-900',
        };
      case 'warning':
        return {
          container: 'border-amber-200 bg-amber-50/60 text-amber-950',
          icon: <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />,
          titleColor: 'text-amber-900',
        };
      case 'note':
      default:
        return {
          container: 'border-blue-200 bg-blue-50/60 text-blue-950',
          icon: <Info className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />,
          titleColor: 'text-blue-900',
        };
    }
  };

  const style = getStyles();

  return (
    <div className={`my-5 rounded-xl border p-4 text-sm leading-relaxed ${style.container}`}>
      <div className="flex items-start gap-3">
        {style.icon}
        <div>
          {title && <div className={`font-semibold mb-1 ${style.titleColor}`}>{title}</div>}
          <div className="text-zinc-700">{message}</div>
        </div>
      </div>
    </div>
  );
}
