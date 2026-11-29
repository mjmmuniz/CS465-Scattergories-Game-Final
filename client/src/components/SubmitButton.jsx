import React from 'react';

export default function SubmitButton(props) {
    const {label, onSubmit, className} = props;
    return (
        <button
            type='submit'
            onSubmit={onSubmit}
            className={className}
        >
            {label}
        </button>
    );
}
