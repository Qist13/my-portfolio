import { useState } from "react";
import { socials } from "../data/socials";
import { EnvelopeIcon } from "../os/icons";
import StatusBar from "./StatusBar";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/mwvgwzno";

const EMPTY = { name: "", email: "", message: "" };

const STATUS_TEXT = {
    idle: "Ready",
    sending: "Sending...",
    success: "Message sent! I'll get back to you soon.",
    error: "Something went wrong. Please try again or email me directly.",
};

function ContactApp() {
    const [formData, setFormData] = useState(EMPTY);
    const [status, setStatus] = useState("idle");

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus("sending");

        try {
            const res = await fetch(FORMSPREE_ENDPOINT, {
                method: "POST",
                headers: { Accept: "application/json" },
                body: new FormData(e.target),
            });

            if (res.ok) {
                setStatus("success");
                setFormData(EMPTY);
            } else {
                setStatus("error");
            }
        } catch (err) {
            console.error(err);
            setStatus("error");
        }
    };

    return (
        <>
            <form
                onSubmit={handleSubmit}
                className="flex-1 min-h-0 overflow-auto flex flex-col gap-2 p-1"
            >
                <div className="flex items-center gap-1 shrink-0">
                    <button
                        type="submit"
                        className="btn"
                        disabled={status === "sending"}
                    >
                        <span className="flex items-center gap-1.5">
                            <EnvelopeIcon className="w-4 h-4" />
                            Send
                        </span>
                    </button>
                    <div className="flex gap-1 ml-auto">
                        {socials.map((s) => (
                            <a
                                key={s.name}
                                href={s.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={s.name}
                                title={s.name}
                                className="btn !min-w-0 !px-1.5"
                            >
                                <s.icon className="w-4 h-4" />
                            </a>
                        ))}
                    </div>
                </div>

                <div className="separator shrink-0" />

                <p className="leading-relaxed shrink-0">
                    I'm currently looking for software engineering
                    opportunities and would love to connect. Feel free to reach
                    out if you have a question, opportunity, or just want to
                    chat.
                </p>

                <div className="grid grid-cols-[auto_1fr] items-center gap-x-2 gap-y-1.5 shrink-0">
                    <span className="text-right">To:</span>
                    <div className="field bg-face! text-shade truncate">
                        Qi Kun Xia
                    </div>

                    <label htmlFor="name" className="text-right">
                        Name:
                    </label>
                    <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Tom Pherry"
                        className="field min-w-0"
                    />

                    <label htmlFor="email" className="text-right">
                        Email:
                    </label>
                    <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="your@email.com"
                        className="field min-w-0"
                    />
                </div>

                <label htmlFor="message" className="sr-only">
                    Message
                </label>
                <textarea
                    id="message"
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Hi, I would love to have a chat!"
                    className="field flex-1 min-h-32 resize-none leading-relaxed"
                />
            </form>
            <StatusBar items={[STATUS_TEXT[status]]} />
        </>
    );
}

export default ContactApp;
