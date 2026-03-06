import Button from './Button';

export default {
  title: 'products/buttons',
  component: Button,
};

export const Primary = {
    args: {
        primary: true,
        label: 'Button',
        onClick: () => alert('You clicked the primary button'),
        loading: false,
        size: 'medium',
        color: '#007bff',
        fullWidth: false,
        icon: '🚀',
        iconPosition: 'left',
        ariaLabel: 'primary-button',
    },
};

export const Secondary = {
    args: {
        primary: false,
        label: 'Click me',
        onClick: () => console.log('You clicked the secondary button'),
    },
};

export const Danger = {
    args: {
        primary: false,
        label: 'Click me',
        onClick: () => console.log('You clicked the danger button'),
    },
};
