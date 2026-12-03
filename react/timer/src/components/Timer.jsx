import Button from "./Button";
import Title from "./Title";

function Timer({ tagName, text, actions }) {

    return (
        <section
            className='grid max-w-96 grid-row-2 gap-4 bg-[#87f6ff] p-10 shadow-xl text-center rounded-md'
        >
            <Title tagName={tagName} children={text} />
            {actions && (
                <div className="grid grid-cols-2 gap-4">
                    {actions.map(({ id, label, ...props }) =>
                        <Button
                            key={id}

                            {...props}
                        >
                            {label}
                        </Button>
                    )}
                </div>
            )}
        </section>
    );
}

export default Timer;