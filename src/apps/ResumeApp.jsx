const RESUME_URL = "/resume.pdf";

function ResumeApp() {
    return (
        <>
            <div className="flex flex-wrap gap-1 mb-[3px] shrink-0">
                <a
                    href={RESUME_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn"
                >
                    Open in new tab
                </a>
                <a href={RESUME_URL} download="Qikun_Xia_Resume.pdf" className="btn">
                    Download
                </a>
            </div>
            <div className="sunken bg-shade flex-1 min-h-0 p-[2px]">
                <iframe
                    src={`${RESUME_URL}#view=FitH`}
                    title="Resume"
                    className="w-full h-full bg-white"
                />
            </div>
        </>
    );
}

export default ResumeApp;
