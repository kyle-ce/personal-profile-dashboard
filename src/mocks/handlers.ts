import { http, HttpResponse } from "msw";

export const handlers = [
  http.get("/profile", () => {
    return HttpResponse.json({
      name: "John Doe",
      email: "john.doe@example.com",
      avatar:
        "https://images.unsplash.com/vector-1740737650825-1ce4f5377085?q=80&w=1480&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      bio: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Facilis minima consequuntur at hic adipisci, sequi atque esse natus nostrum corrupti. Officiis et reiciendis recusandae harum a pariatur itaque qui nesciunt",
      favorites: [
        { id: 1, name: "React" },
        { id: 2, name: "TypeScript" },
        { id: 3, name: "Node.js" },
        { id: 4, name: "Tanstack" },
        { id: 5, name: "Docker" },
      ],
    });
  }),
];
