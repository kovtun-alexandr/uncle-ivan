function Timer(actions) {
    return (
        <form action="#">
            <div className="row">
                <label htmlFor="time">
                    <input
                        id="time"
                        type="number"
                        min={0}
                    />
                </label>
            </div>
            {actions && (
                <div className="row">
                    {actions.map(action =>
                    )}
                </div>
            )}
        </form>
    );
}

export default Timer;