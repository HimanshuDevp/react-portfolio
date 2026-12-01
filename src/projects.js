export const projects = [
  {
    name: "Release management",
    title: "Enterprise release management & distribution",
    summary:
      "A distribution platform that gives each customer access to their software releases and alerts them when a release is ready.",
    contribution:
      "I designed, built, and deployed the application independently. Microsoft Entra ID handles sign-in, Azure Blob Storage holds release files, and SignalR and email deliver release notifications.",
    stack: [
      ".NET 10",
      "Angular 21",
      "SQL Server",
      "Azure App Service",
      "SignalR",
    ],
  },
  {
    name: "Semantic bug search",
    title: "Enterprise AI semantic bug search",
    summary:
      "A search tool that helps engineers find related bug reports by describing an issue in their own words.",
    contribution:
      "I used vector embeddings and similarity search to retrieve relevant reports for a retrieval-augmented generation workflow. I built query APIs with MediatR and integrated Ollama, OpenAI, and Gemini.",
    stack: [".NET 8", "Angular", "SQL Server", "RAG", "MediatR"],
  },
  {
    name: "Legacy modernization",
    title: "Legacy application modernization",
    summary:
      "I independently reverse-engineered and modernized a .NET Framework application used by about 50 people, rebuilding its workflows with Angular and .NET 10 Web APIs.",
    contribution:
      "I reduced redundant API calls and database queries. Requests that typically took 10–15 seconds in the legacy application now complete in milliseconds for typical datasets and in about 1–2 seconds for large datasets.",
    stack: [".NET Framework", ".NET 10", "Angular", "SQL Server"],
  },
  {
    name: "Patient consultations",
    title: "Patient–doctor consultation system",
    summary:
      "A healthcare platform for scheduling appointments, searching for patients, and managing providers.",
    contribution:
      "As part of the development team, I implemented features using CQRS and connected backend APIs to Angular workflows.",
    stack: [".NET Core", "Angular", "CQRS", "SQL Server"],
  },
  {
    name: "Carbon emissions",
    title: "Carbon emissions accounting platform",
    summary:
      "A platform for U.S. organizations to record and track greenhouse gas emissions from their vehicles and buildings.",
    contribution:
      "I worked with the development team to build the platform and developed backend services using Entity Framework and the Repository Pattern.",
    stack: [
      ".NET 6",
      "Angular 16",
      "Entity Framework",
      "SQL Server",
      "Repository Pattern",
    ],
  },
];
