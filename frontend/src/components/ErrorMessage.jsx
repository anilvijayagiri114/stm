function ErrorMessage({ message, onRetry }) {
    return (
        <div className="error-container">
            <h2>Error</h2>
            <p>{message}</p>
            <button onClick={onRetry}>Retry</button>
        </div>
    );
}
export default ErrorMessage;