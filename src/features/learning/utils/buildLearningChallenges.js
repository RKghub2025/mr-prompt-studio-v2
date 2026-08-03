const challengeTemplates = [
  {
    chapterId: "chapter-2",
    difficulty: "Beginner",
    title: "Frame a prompt as an Agile superpower",
    objective:
      "Use the core prompt anatomy components to make AI guidance clear for Agile team outcomes.",
    scenario:
      "Your Agile team needs a reliable way to generate stakeholder-ready sprint summaries from raw notes.",
    task:
      "Craft a prompt that specifies the role, task, context, input data, tone, and output format so the model can produce a concise sprint summary.",
    hint:
      "Recall Chapter 2: each prompt should include a role, a direct task, the relevant context, the input data, the desired tone, and the output structure.",
    solution:
      "Role: Act as a senior Agile coach. Task: Summarize the sprint notes into a concise update. Context: The team completed three user stories, addressed two blockers, and has a demo on Friday. Input Data: [raw sprint notes]. Tone: Professional and optimistic. Format: A short paragraph followed by bullet points."
  },
  {
    chapterId: "chapter-3",
    difficulty: "Beginner",
    title: "Assemble a complete prompt anatomy",
    objective:
      "Demonstrate how to structure a robust prompt using the six anatomy components.",
    scenario:
      "A Product Owner wants to generate acceptance criteria from a user story while keeping stakeholder language simple.",
    task:
      "Write a prompt that clearly instructs the model to create acceptance criteria for the user story, using role, task, context, input, tone, and format.",
    hint:
      "Use the chapter framework: role first, then the exact task, followed by why it matters, the input to process, the desired tone, and the output format.",
    solution:
      "Role: Act as a Product Owner. Task: Create acceptance criteria for the user story. Context: This user story will guide the development team and ensure stakeholder needs are met. Input Data: 'As a user, I want to filter products by color so I can find what I want faster.' Tone: Clear and user-focused. Format: A numbered list of acceptance criteria."
  },
  {
    chapterId: "chapter-4",
    difficulty: "Intermediate",
    title: "Choose the right prompt technique",
    objective:
      "Apply in-context prompting techniques to improve output quality for a real Agile scenario.",
    scenario:
      "A QA Engineer needs a detailed test plan outline for an e-commerce checkout feature.",
    task:
      "Select either zero-shot, few-shot, chain-of-thought, or least-to-most prompting and explain why it fits this request.",
    hint:
      "Review Chapter 4: zero-shot is direct, few-shot uses examples, chain-of-thought helps reasoning, and least-to-most breaks problems into steps.",
    solution:
      "Use few-shot prompting with two examples of test plan outlines to show the model the desired structure, then ask it to generate the e-commerce checkout test plan outline in the same format."
  },
  {
    chapterId: "chapter-5",
    difficulty: "Intermediate",
    title: "Design a prompt for acceptance criteria",
    objective:
      "Use foundational prompting frameworks to guide output format and consistency.",
    scenario:
      "A Business Analyst must turn a feature idea into acceptance criteria for a cross-functional team.",
    task:
      "Write a prompt that uses a sample example to ask the AI for acceptance criteria in a consistent list format.",
    hint:
      "Foundational frameworks like few-shot prompting help the model mimic the example structure and tone.",
    solution:
      "Provide an example: 'Request: Create acceptance criteria for a login page. Output: 1. Users can log in with email and password...'. Then ask the model to create acceptance criteria for the new feature using the same numbered list format."
  },
  {
    chapterId: "chapter-6",
    difficulty: "Advanced",
    title: "Plan a multi-step prompt chain",
    objective:
      "Build a multi-stage prompt strategy for a complex Agile planning task.",
    scenario:
      "Your team is preparing for a release planning workshop and needs a clear sequence of prompts to define goals, risks, and test areas.",
    task:
      "Outline the first two prompts in a least-to-most sequence and explain how each prompt builds on the previous output.",
    hint:
      "Least-to-most breaking means the first prompt defines the problem, the second prompt drills into one subtask based on the first response.",
    solution:
      "Prompt 1: Ask the model to list the primary release goals and risks for the workshop. Prompt 2: Based on those goals and risks, ask for a list of critical test areas and acceptance criteria for the top two risks."
  }
];

export default function buildLearningChallenges(course) {
  if (!course || !course.getChapter) {
    return [];
  }

  return challengeTemplates
    .map((template) => {
      const chapter = course.getChapter(template.chapterId);
      if (!chapter) return null;

      return {
        ...template,
        id: `challenge-${template.chapterId}`,
        chapterTitle: chapter.title,
      };
    })
    .filter(Boolean);
}
