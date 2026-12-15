export type ResourceMenuItem = {
  label: string;
  featured?: boolean;
  to?: string;
};

export type ResourceMenuColumn = {
  title: string;
  items: ResourceMenuItem[];
};

export const resourceColumns: ResourceMenuColumn[] = [
  {
    title: "Consulting Resources",
    items: [
      { label: "TI Framework", featured: true, to: "/resources/ti-framework" },
  
  
     
    ],
  },
  {
    title: "AI Resources",
    items: [
      {
        label: "AISWITCH™ Framework",
        featured: true,
        to: "/resources/aiswitch-framework",
      },
   

    ],
  },
  {
    title: "Marketing Resources",
    items: [
      { label: "Copygamie Framework", featured: true, to: "/copygamie-framework-free-use" },
   
    ],
  },

{
  title: "Towards Frontier enterprises 3.0",
  items: [
    {
      label: "Towards Frontier Enterprises 3.0",
      featured: true,
      to: "/resources/towards-frontier-enterprises-3",
    },
  ],
},

];
