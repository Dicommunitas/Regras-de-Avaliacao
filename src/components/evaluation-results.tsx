import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";

const candidate = {
  name: "Alex Johnson",
  role: "Lead Product Designer",
  avatar: "https://placehold.co/100x100.png",
  initials: "AJ",
  readiness: {
    score: 85,
    status: "Ready for Promotion",
  },
  evidences: [
    {
      id: "ev1",
      title: "Led 'Project Innovate' Redesign",
      summary: "Successfully led the end-to-end redesign of our flagship product, resulting in a 20% increase in user engagement.",
      details: "Managed a team of 3 designers, conducted extensive user research, and collaborated with engineering to deliver a modern, intuitive UI. The project was completed on time and under budget.",
    },
    {
      id: "ev2",
      title: "Mentorship and Team Growth",
      summary: "Mentored two junior designers, helping them grow into mid-level roles within a year.",
      details: "Provided regular 1:1 coaching, created personalized development plans, and led knowledge-sharing sessions that upskilled the entire design team. Both mentees are now leading their own small projects.",
    },
    {
      id: "ev3",
      title: "Streamlined Design-to-Dev Handoff",
      summary: "Initiated and implemented a new design system and handoff process, reducing development rework by 30%.",
      details: "Using Figma's component libraries and a clear documentation strategy, we created a single source of truth for design assets. This improved consistency and efficiency across 4 product teams.",
    },
  ],
};

export function EvaluationResults() {
  return (
    <Card className="overflow-hidden shadow-lg">
      <CardHeader className="flex flex-col items-center gap-4 p-6 text-center bg-card sm:flex-row sm:text-left">
        <Avatar className="w-24 h-24 border-2 border-primary" data-ai-hint="person portrait">
          <AvatarImage src={candidate.avatar} alt={candidate.name} />
          <AvatarFallback className="text-3xl">{candidate.initials}</AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <CardTitle className="text-2xl font-headline">{candidate.name}</CardTitle>
          <CardDescription className="text-base">{candidate.role}</CardDescription>
        </div>
      </CardHeader>
      <CardContent className="p-6 space-y-6">
        <div>
          <h3 className="mb-2 text-lg font-semibold">Promotion Readiness</h3>
          <div className="flex items-center gap-4">
            <Progress value={candidate.readiness.score} className="flex-1" aria-label={`Readiness score of ${candidate.readiness.score}%`} />
            <span className="text-lg font-medium font-mono">{candidate.readiness.score}%</span>
          </div>
          <Badge variant="secondary" className="mt-3">{candidate.readiness.status}</Badge>
        </div>
        <Separator />
        <div>
          <h3 className="mb-2 text-lg font-semibold">Key Evidence</h3>
          <Accordion type="single" collapsible className="w-full">
            {candidate.evidences.map((evidence) => (
              <AccordionItem value={evidence.id} key={evidence.id}>
                <AccordionTrigger className="text-left hover:no-underline">
                  <div className="flex flex-col">
                    <span className="font-medium">{evidence.title}</span>
                    <span className="text-sm font-normal text-muted-foreground">{evidence.summary}</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground">
                  {evidence.details}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </CardContent>
    </Card>
  );
}
