// back / reset button component
// used in create game and join game screen to return to home screen

// passed in button label, on click action, class name
export default function BackButton(props) {
    const {label, onClick, className} = props;
    return (
        <button
            type='reset'            // type is always reset
            onClick={onClick}
            className={className}
        >
        {label}
        </button>
    );
}
