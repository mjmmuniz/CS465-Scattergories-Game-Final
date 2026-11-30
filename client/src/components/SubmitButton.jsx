import React from 'react';

export default function SubmitButton(props) {
    const {label, className} = props;
    return (
        <button
            type='submit'
            //onSubmit={onSubmit}
            className={className}
        >
            {label}
        </button>
    );
}
