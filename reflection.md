# Reflection: How AI Impacted My Build Process

## Introduction

Building the VirtuTrek website with the help of AI tools like GitHub Copilot and Vercel v0 was a transformative experience. These tools fundamentally changed how I approached scaffolding features, writing tests, and documenting my codebase. This reflection explores what worked well, what felt limiting, and the lessons I learned about prompting, reviewing, and iterating with AI.

## How Copilot and Vercel v0 Helped

GitHub Copilot was invaluable for generating boilerplate code, suggesting best practices, and accelerating the development of new features. Whenever I needed a new component, utility function, or even a test file, Copilot provided context-aware suggestions that often matched professional standards. For example, when I asked Copilot to scaffold a Jest test for my booking page, it not only generated the test but also included both success and failure cases, saving me time and ensuring coverage.

Vercel v0 streamlined the process of deploying and previewing changes. Its integration with Next.js and serverless functions made it easy to scaffold API routes and dynamic pages. The ability to instantly preview deployments and roll back changes gave me confidence to experiment and iterate quickly. Vercel v0 also provided templates and configuration suggestions that helped me align my project structure with industry best practices.

## What Worked Well

The synergy between Copilot and Vercel v0 made the build process highly efficient. Copilot's code suggestions were contextually relevant, reducing the need to search documentation or Stack Overflow. It excelled at generating repetitive code, such as mapping over arrays to render UI elements, and at scaffolding tests and documentation. Vercel v0's deployment pipeline was seamless, allowing me to focus on building rather than configuring infrastructure.

Prompting Copilot with clear, specific requests yielded the best results. For instance, asking for a "JSDoc-style docstring and inline comments" produced well-documented code, while vague prompts led to generic or less useful suggestions. The iterative workflow—prompting, reviewing, and refining—was key to achieving high-quality output.

## What Felt Limiting

Despite its strengths, Copilot sometimes struggled with complex logic or project-specific conventions. It occasionally generated code that was syntactically correct but semantically off, requiring manual review and adjustment. For larger refactors or architectural decisions, Copilot's suggestions were less reliable and sometimes missed edge cases.

Vercel v0, while powerful, had limitations in customizing build and deployment pipelines beyond its standard templates. Integrating third-party services or handling advanced configuration sometimes required manual intervention.

Another limitation was the lack of deep understanding of my project's evolving context. Copilot could not always infer relationships between files or maintain consistency across the codebase without explicit guidance.

## What I Learned

Working with AI taught me the importance of clear, precise prompting. The more context I provided, the better the suggestions. I learned to break down tasks into smaller, well-defined requests and to review Copilot's output critically before committing changes. Iteration was essential—rarely was the first suggestion perfect, but refining prompts and editing the generated code led to robust solutions.

I also learned that AI is a powerful collaborator, not a replacement for human judgment. Reviewing and testing AI-generated code is crucial to ensure quality and maintainability. The process of iterating with Copilot and Vercel v0 made me a more thoughtful developer, encouraging me to articulate requirements and review code with a critical eye.

## Conclusion

AI tools like Copilot and Vercel v0 significantly accelerated my build process, improved code quality, and made documentation and testing more accessible. While there are limitations, the benefits far outweigh the drawbacks when used thoughtfully. The experience reinforced the value of clear communication, iterative development, and human oversight in building modern web applications.
