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
    status: "Pronto para Promoção",
  },
  evidences: [
    {
      id: "ev1",
      title: "Liderou o Redesenho do 'Projeto Inovar'",
      summary: "Liderou com sucesso o redesenho de ponta a ponta do nosso principal produto, resultando em um aumento de 20% no engajamento do usuário.",
      details: "Gerenciou uma equipe de 3 designers, conduziu extensa pesquisa de usuários e colaborou com a engenharia para entregar uma UI moderna e intuitiva. O projeto foi concluído no prazo e dentro do orçamento.",
    },
    {
      id: "ev2",
      title: "Mentoria e Crescimento da Equipe",
      summary: "Orientou dois designers juniores, ajudando-os a crescer para cargos de nível médio em um ano.",
      details: "Forneceu coaching individual regular, criou planos de desenvolvimento personalizados e liderou sessões de compartilhamento de conhecimento que capacitaram toda a equipe de design. Ambos os mentorados agora estão liderando seus próprios pequenos projetos.",
    },
    {
      id: "ev3",
      title: "Otimização da Entrega do Design para o Desenvolvimento",
      summary: "Iniciou e implementou um novo sistema de design e processo de entrega, reduzindo o retrabalho de desenvolvimento em 30%.",
      details: "Usando as bibliotecas de componentes do Figma e uma estratégia de documentação clara, criamos uma única fonte de verdade para os ativos de design. Isso melhorou a consistência e a eficiência em 4 equipes de produtos.",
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
          <h3 className="mb-2 text-lg font-semibold">Prontidão para Promoção</h3>
          <div className="flex items-center gap-4">
            <Progress value={candidate.readiness.score} className="flex-1" aria-label={`Pontuação de prontidão de ${candidate.readiness.score}%`} />
            <span className="text-lg font-medium font-mono">{candidate.readiness.score}%</span>
          </div>
          <Badge variant="secondary" className="mt-3">{candidate.readiness.status}</Badge>
        </div>
        <Separator />
        <div>
          <h3 className="mb-2 text-lg font-semibold">Evidências Principais</h3>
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
