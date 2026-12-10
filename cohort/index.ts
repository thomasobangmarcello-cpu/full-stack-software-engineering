interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const member: CohortMember = {
  name: "thomas obang marcello",
  location: "Nairobi, Kenya",
  goals: [
    "Become a full-stack software engineer",
    "Learn TypeScript and JavaScript",
    "Build real-world applications",
    "Collaborate with other developers"
  ],
  githubUrl: "https://github.com/YOUR-USERNAME"
};

function introduce(member: CohortMember): string {
  return `Hi, my name is ${member.name}, I'm from ${member.location}, and my goals are to ${member.goals.join(", ")}.`;
}

console.log(introduce(member));