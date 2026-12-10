// submit button component
// used for submitting forms

// passed in button label and class name
export default function SubmitButton(props) {
    const {label, className} = props;
    return (
        <button
            type='submit'           // type is always submit
            className={className}
        >
            {label}
        </button>
    );
}
