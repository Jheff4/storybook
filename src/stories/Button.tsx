import './styles.css';

interface ButtonProps {
    label: string;
    onClick: () => void;
    primary?: boolean;
    loading?: boolean;
    size?: 'small' | 'medium' | 'large';
    color?: string;
    fullWidth?: boolean;
    icon?: React.ReactNode;
    iconPosition?: 'left' | 'right';
    ariaLabel?: string;
}

const Button = ({ primary = false, size = 'medium', color = '#007bff', fullWidth = false, loading = false, onClick, ariaLabel, icon, iconPosition = 'left', label }: ButtonProps) => {
    
    const buttonClass = `
        button
        ${primary ? 'button--primary' : 'button--secondary'}
        ${size ? `button--${size}` : 'button--medium'}
        ${color ? `button--${color}` : ''}
        ${fullWidth ? 'button--full-width' : ''}
        ${loading ? 'button--loading' : ''}
    `;

    return (
        <button 
            className={buttonClass} 
            onClick={onClick} 
            aria-label={ariaLabel}
            style={color ? { backgroundColor: color, color: 'white' } : {}}
        >
            {loading && <span className="button__loading-spinner">Loading...</span>}
            {icon && iconPosition === 'left' && (<span className="button__icon">{icon}</span>)}
            <span className="button__label">{label}</span>
            {icon && iconPosition === 'right' && (<span className="button__icon">{icon}</span>)}
        </button>
    );
}

export default Button;
