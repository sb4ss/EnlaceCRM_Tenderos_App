// InputLabel.tsx
import React from 'react';
import './InputLabel.css';

type InputVariant = 'numeric' | 'text' | 'email' | 'password';

interface InputLabelProps {
    id?: string;
    className?: string;
    value: string;
    onChange: (value: string) => void;
    disabled?: boolean;
    required?: boolean;
    autoComplete?: string;
    variant?: InputVariant;
    label?: string;
}

const variantConfig: Record<InputVariant, {
    type: string;
    inputMode: React.HTMLAttributes<HTMLInputElement>['inputMode'];
    sanitize: (value: string) => string;
}> = {
    numeric: { type: 'text', inputMode: 'numeric', sanitize: (v) => v.replace(/\D/g, '') },
    text: { type: 'text', inputMode: 'text', sanitize: (v) => v },
    email: { type: 'email', inputMode: 'email', sanitize: (v) => v.trim() },
    password: { type: 'password', inputMode: 'text', sanitize: (v) => v },
};

export const InputLabel: React.FC<InputLabelProps> = ({
    id,
    className = '',
    value,
    onChange,
    disabled = false,
    required = false,
    autoComplete = 'off',
    variant = 'text',
    label,
}) => {
    const { type, inputMode, sanitize } = variantConfig[variant];

    return (
        <div className="input-label-wrapper">
            <input
                className={`input-label-field ${className}`}
                type={type}
                id={id}
                inputMode={inputMode}
                placeholder=" "
                value={value}
                onChange={(e) => onChange(sanitize(e.target.value))}
                disabled={disabled}
                autoComplete={autoComplete}
                required={required}
            />
            {label && (
                <label className="floating-label" htmlFor={id}>
                    {label}
                </label>
            )}
        </div>
    );
};