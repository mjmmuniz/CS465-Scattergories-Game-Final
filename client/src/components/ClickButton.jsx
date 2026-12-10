// click button component (most general use)
// used for navigating and updating

// passed in button type, on click action, class name, and button label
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
