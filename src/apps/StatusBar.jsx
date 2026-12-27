function StatusBar({ items }) {
    return (
        <div className="flex gap-[3px] mt-[3px] text-xs shrink-0">
            {items.map((text, i) => (
                <div
                    key={i}
                    className={`thin-sunken px-1.5 py-0.5 truncate ${i === 0 ? "flex-1" : ""}`}
                >
                    {text}
                </div>
            ))}
        </div>
    );
}

export default StatusBar;
