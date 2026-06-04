export type Tool = {
  name: string;
  category: string;
  bestFor: string;
  howIUseIt: string;
  status: string;
  lesson: string;
  link: string;
};

export const tools: Tool[] = [
  {
    name: "ChatGPT / GPT",
    category: "AI Assistant",
    bestFor: "Thinking through ideas, writing clearer notes, and getting unstuck while learning.",
    howIUseIt: "I use it as my main thinking partner for project planning, explanations, drafts, and small coding questions.",
    status: "Currently using",
    lesson: "The better I explain what I am trying to build, the more useful the answer becomes.",
    link: "https://chatgpt.com"
  },
  {
    name: "Gemini",
    category: "AI Assistant",
    bestFor: "Comparing AI answers and getting another angle on research, writing, and product ideas.",
    howIUseIt: "I use it alongside ChatGPT when I want a second perspective or a different explanation.",
    status: "Currently using",
    lesson: "Different models can surface different assumptions, which helps me question my first draft.",
    link: "https://gemini.google.com"
  },
  {
    name: "Google AI Studio",
    category: "AI Development",
    bestFor: "Testing prompts and learning how AI app building works at a more hands-on level.",
    howIUseIt: "I use it to explore model behavior, try prompt ideas, and understand the gap between chat and product.",
    status: "Currently using",
    lesson: "Small experiments are easier to learn from than trying to design a complete AI product all at once.",
    link: "https://aistudio.google.com"
  },
  {
    name: "GitHub",
    category: "Code Hosting",
    bestFor: "Saving code, tracking progress, and keeping a visible history of what I am building.",
    howIUseIt: "I use it as the source of truth for small projects, experiments, and learning milestones.",
    status: "Currently using",
    lesson: "A project feels more real once it is in a repo and the progress is visible.",
    link: "https://github.com"
  },
  {
    name: "X",
    category: "Build in Public",
    bestFor: "Following builders, sharing progress, and learning from what people are making in public.",
    howIUseIt: "I use it to observe AI builder workflows, collect ideas, and document pieces of my own journey.",
    status: "Currently using",
    lesson: "Documenting small steps makes the learning process easier to continue.",
    link: "https://x.com"
  },
  {
    name: "Vercel",
    category: "Deployment",
    bestFor: "Publishing small web projects quickly and turning local work into something shareable.",
    howIUseIt: "I use it to deploy Next.js projects and check how my work feels outside the local environment.",
    status: "Currently using",
    lesson: "Shipping a small version teaches more than waiting for a perfect version.",
    link: "https://vercel.com"
  }
];
