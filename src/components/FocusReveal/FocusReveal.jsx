import { useEffect, useRef, useState } from "react";
import "./focusReveal.css";

/*
   Revela o título palavra por palavra, uma única vez.
   Animar por palavra (e não por letra) deixa o texto legível
   desde o início e evita que ele suma ao rolar a página.
*/
const FocusReveal = ({
    text,
    as: Tag = "h2",
    className = "",
    blur = 8,
    stagger = 70,
}) => {
    const elementRef = useRef(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const element = elementRef.current;

        if (!element) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.35 }
        );

        observer.observe(element);

        return () => observer.disconnect();
    }, []);

    const words = text.split(" ");

    return (
        <Tag
            ref={elementRef}
            className={`focus-reveal ${className}`}
            aria-label={text}
        >
            {words.map((word, index) => (
                <span key={`${word}-${index}`} aria-hidden="true">
                    <span
                        className={`focus-reveal-word ${visible ? "is-visible" : ""}`}
                        style={{
                            "--focus-delay": `${index * stagger}ms`,
                            "--focus-blur": `${blur}px`,
                        }}
                    >
                        {word}
                    </span>
                    {index < words.length - 1 && " "}
                </span>
            ))}
        </Tag>
    );
};

export default FocusReveal;
