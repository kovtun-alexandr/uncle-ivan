const style = {
    h1: 'text-4xl font-bold',
    h2: 'text-3xl font-bold',
    h3: 'text-2xl font-semibold',
    h4: 'text-xl font-semibold',
    h5: 'text-lg font-medium',
    h6: 'text-bace font-medium',
}

function Title({ tagName = h1, children, className = '', ...props }) {
    const Tag = tagName

    return (
        <Tag className={`${style[tagName] ?? ''}`}>
            {children}
        </Tag>
    );
}

export default Title;