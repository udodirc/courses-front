import api from "../api";

interface Counter {
    id: number;
    name: string;
    filename: string | null;
    content: string;
    type: number;
}

interface CountersResponse {
    data: Counter[];
}

const appendToHead = (content: string, counterId: number) => {
    // Не добавляем один счётчик повторно
    if (document.head.querySelector(`[data-seo-counter="${counterId}"]`)) {
        return;
    }

    const template = document.createElement("template");
    template.innerHTML = content.trim();

    const elements = Array.from(template.content.childNodes);

    elements.forEach((node) => {
        if (node instanceof HTMLScriptElement) {
            const script = document.createElement("script");

            Array.from(node.attributes).forEach((attribute) => {
                script.setAttribute(attribute.name, attribute.value);
            });

            script.textContent = node.textContent;

            script.dataset.seoCounter = String(counterId);

            document.head.appendChild(script);
        } else {
            const element = node.cloneNode(true) as HTMLElement;

            if (element instanceof HTMLElement) {
                element.dataset.seoCounter = String(counterId);
            }

            document.head.appendChild(element);
        }
    });
};

export const loadSeoCounters = async () => {
    try {
        const { data } = await api.get<CountersResponse>("/seo/counters");

        data.data.forEach((counter) => {
            if (counter.type === 0 && counter.content) {
                appendToHead(counter.content, counter.id);
            }
        });

        console.log("SEO counters loaded:", data.data);
    } catch (error) {
        console.error("Ошибка загрузки SEO счетчиков", error);
    }
};