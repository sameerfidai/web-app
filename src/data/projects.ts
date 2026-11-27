export interface Project {
    name: string;
    description: string[];
    tech: string[];
    link: {
        url: string;
        label: string;
    };
}

export const projects: Project[] = [
    {
        name: "finio",
        description: [
            "personal finance app with real-time bank syncing and net worth tracking",
            "plaid integration, transaction ingestion, multi-account support, daily snapshots",
            "streaming ai financial analyst (claude + sse) grounded in live plaid data, with conversation history and prompt caching"
        ],
        tech: ["next.js", "fastapi", "postgresql", "plaid", "anthropic api"],
        link: {
            url: "https://finio-tawny-seven.vercel.app/",
            label: "website →",
        },
    },
    {
        name: "travelbuddy",
        description: [
            "travel planning app for discovering destinations and building trips",
            "oauth, day-by-day itinerary builder, budget tracking, multi-currency conversion",
            "real-time weather, google maps/places api, user reviews, redis caching"
        ],
        tech: ["react", "node.js", "express", "mongodb", "redis"],
        link: {
            url: "https://travel-buddy-phi.vercel.app/",
            label: "website →",
        },
    },
    {
        name: "base explorer",
        description: [
            "blockchain explorer for coinbase's base L2 network",
            "wallet balances, transaction history, block data via direct rpc, real-time eth price data",
        ],
        tech: ["react", "typescript", "fastapi", "python", "web3.py", "tailwindcss"],
        link: {
            url: "https://base-explorer.vercel.app/",
            label: "website →",
        },
    },
    {
        name: "fivelegflex",
        description: [
            "serverless sports analytics app aggregating odds from multiple sportsbooks",
            "real-time data for nba, nfl, mlb, wnba, cfb, mls, and more",
            "aws lambda + api gateway, automated deploys via github actions",
        ],
        tech: ["next.js", "python", "aws", "github actions"],
        link: {
            url: "https://fivelegflex.com",
            label: "website →",
        },
    },
    {
        name: "crypto stats",
        description: [
            "real-time cryptocurrency dashboard",
            "market statistics and trends",
        ],
        tech: ["react", "html", "css"],
        link: {
            url: "https://crypto-stats-app.netlify.app/",
            label: "website →",
        },
    },
];