function Button({ children, ...props }) {
    return (
        <button
            {...props}
            className="rounded-md py-2 px-4 uppercase text-white font-semibold bg-blue-400 hover:bg-blue-600"
        >
            {children}
        </button>
    );
}

export default Button;