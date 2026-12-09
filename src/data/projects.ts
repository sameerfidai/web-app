export interface Project {
    name: string;
    description: string[];
    tech: string[];
    link?: {
        url: string;
        label: string;
    };
    image?: {
        src: string;
        caption: string;
    };
}

export const projects: Project[] = [
    {
        name: "Finio",
        description: [
            "A personal finance app with Plaid integration that synchronizes multiple linked bank accounts and tracks net worth through daily snapshots.",
            "Includes a streaming AI financial analyst built on Claude and server-sent events, grounded in live Plaid account data, with multi-turn conversation history and prompt caching.",
        ],
        tech: ["Next.js", "FastAPI", "PostgreSQL", "Plaid", "Anthropic API"],
        link: {
            url: "https://finio-tawny-seven.vercel.app/",
            label: "finio-tawny-seven.vercel.app",
        },
        image: {
            src: "/projects/finio.jpg",
            caption: "Finio, the overview dashboard, shown with sample data.",
        },
    },
];
