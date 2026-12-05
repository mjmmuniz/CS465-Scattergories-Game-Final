export default function BackButton(props) {
    const {label, onClick, className} = props;
    return (
        <button
            type='reset'
            onClick={onClick}
            className={className}
        >
        {label}
        </button>
    );
}
