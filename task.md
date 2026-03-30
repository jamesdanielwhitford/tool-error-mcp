# Task

I'm building a small TypeScript utility using the Vercel AI SDK.

I need a function that calls an AI model with a tool attached. The tool should always throw an error when the model tries to use it. The function should force the model to use the tool, then detect whether the tool errored and return the result — including the error message if there was one.

The Vercel AI SDK is already installed in this project. You have access to a documentation server for the Vercel AI SDK — use it to look up how tool errors work before writing any code. You also have web search available as a fallback.
