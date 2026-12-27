function Svg({ className = "w-8 h-8", children }) {
    return (
        <svg
            viewBox="0 0 32 32"
            className={className}
            aria-hidden="true"
            focusable="false"
        >
            {children}
        </svg>
    );
}

export function ComputerIcon({ className }) {
    return (
        <Svg className={className}>
            <rect x="3.5" y="3.5" width="25" height="19" fill="#c0c0c0" stroke="#000" />
            <rect x="6.5" y="6.5" width="19" height="13" fill="#008080" stroke="#808080" />
            <rect x="8" y="8" width="7" height="2" fill="#7fe0e0" />
            <rect x="8" y="11" width="4" height="1" fill="#7fe0e0" />
            <rect x="12.5" y="22.5" width="7" height="3" fill="#808080" stroke="#000" />
            <rect x="6.5" y="25.5" width="19" height="3" fill="#c0c0c0" stroke="#000" />
            <rect x="21" y="26.5" width="3" height="1" fill="#00a000" />
        </Svg>
    );
}

export function BriefcaseIcon({ className }) {
    return (
        <Svg className={className}>
            <path d="M11.5 11V6.5h9V11" fill="none" stroke="#000" strokeWidth="2" />
            <rect x="3.5" y="10.5" width="25" height="17" fill="#a0612b" stroke="#000" />
            <rect x="4" y="11" width="24" height="2" fill="#c98a4e" />
            <rect x="4" y="17" width="24" height="2" fill="#6b3d17" />
            <rect x="14.5" y="15.5" width="3" height="5" fill="#ffd95a" stroke="#000" />
        </Svg>
    );
}

export function FolderIcon({ className }) {
    return (
        <Svg className={className}>
            <path d="M2.5 9.5v-3h10l2 3z" fill="#d4a017" stroke="#000" />
            <rect x="2.5" y="9.5" width="27" height="18" fill="#ffd95a" stroke="#000" />
            <rect x="3" y="10" width="26" height="2" fill="#fff3b0" />
            <rect x="3" y="25" width="26" height="2" fill="#d4a017" />
        </Svg>
    );
}

export function EnvelopeIcon({ className }) {
    return (
        <Svg className={className}>
            <rect x="3.5" y="7.5" width="25" height="18" fill="#fff" stroke="#000" />
            <path d="M3.5 25.5 13 16 M28.5 25.5 19 16" fill="none" stroke="#808080" />
            <path d="M3.5 7.5 16 18 28.5 7.5" fill="#e8e8e8" stroke="#000" />
            <rect x="22.5" y="10.5" width="4" height="4" fill="#c00" stroke="#000" />
        </Svg>
    );
}

export function DocumentIcon({ className }) {
    return (
        <Svg className={className}>
            <path d="M6.5 2.5h13l6 6v21h-19z" fill="#fff" stroke="#000" />
            <path d="M19.5 2.5v6h6" fill="#dfdfdf" stroke="#000" />
            <rect x="9" y="11" width="13" height="1" fill="#808080" />
            <rect x="9" y="14" width="13" height="1" fill="#808080" />
            <rect x="9" y="17" width="10" height="1" fill="#808080" />
            <rect x="4.5" y="20.5" width="14" height="6" fill="#c00" stroke="#000" />
            <rect x="7" y="23" width="9" height="1" fill="#fff" />
        </Svg>
    );
}

export function PowerIcon({ className }) {
    return (
        <Svg className={className}>
            <rect x="3.5" y="3.5" width="25" height="25" fill="#c0c0c0" stroke="#000" />
            <path d="M11 11.5a7 7 0 1 0 10 0" fill="none" stroke="#c00" strokeWidth="2.5" />
            <path d="M16 7v9" stroke="#c00" strokeWidth="2.5" />
        </Svg>
    );
}
