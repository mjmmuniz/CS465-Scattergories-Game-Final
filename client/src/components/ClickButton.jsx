import React from 'react';

export default function ClickButton(props) {
    const {type, onClick, className, label} = props;
    return (
        <button
            type={type}
            onClick={onClick}
            className={className}
        >
            {label}
        </button>
    );
}