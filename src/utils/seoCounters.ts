import api from "../api";

interface Counter {
    id: number;
    name: string;
    filename: string | null;
    content: string;
    type: number;
}

const executeScript = (original: HTMLScriptElement) => {
    const script = document.createElement("script");

    for (const attribute of original.attributes) {
        script.setAttribute(attribute.name, attribute.value);
    }

    script.textContent = original.textContent;

    document.head.appendChild(script);
};

const appendToHead = (content: string) => {
    const parser = new DOMParser();
    const doc = parser.parseFromString(content, "text/html");

    doc.head.childNodes.forEach((node) => {
        if (node instanceof HTMLScriptElement) {
            executeScript(node);
        } else {
            document.head.appendChild(node.cloneNode(true));
        }
    });

    doc.body.childNodes.forEach((node) => {
        if (node instanceof HTMLScriptElement) {
            executeScript(node);
        } else {
            document.head.appendChild(node.cloneNode(true));
        }
    });
};

export const loadSeoCounters = async () => {
    try {
        const { data } = await api.get<Counter[]>("/seo/counters");

        data.forEach((counter) => {
            if (counter.content) {
                appendToHead(counter.content);
            }
        });
    } catch (error) {
        console.error("Ошибка загрузки SEO счетчиков", error);
    }
};