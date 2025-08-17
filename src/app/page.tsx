
"use client";

import { useState } from "react";
import {
  Award,
  BookOpen,
  Calculator,
  LineChart,
  Target,
  Trash2,
  Users,
  Plus,
  BrainCircuit,
  Info
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

const exemploData = [
    { grupo: 'Grupo 1', colaborador: 'Ana Silva', otimizacao: 100, tempo: 5, distorcoes: 50, desempenho: 100, participacao: 100, participacaoDescricao: 'Certificação AWS', proficiencia: 100 },
    { grupo: 'Grupo 1', colaborador: 'Bruno Costa', otimizacao: 50, tempo: 3, distorcoes: 100, desempenho: 100, participacao: 0, participacaoDescricao: '', proficiencia: 0 },
    { grupo: 'Grupo 1', colaborador: 'Carla Dias', otimizacao: 100, tempo: 8, distorcoes: 0, desempenho: 100, participacao: 100, participacaoDescricao: 'Projeto Interno X', proficiencia: 100 },
    { grupo: 'Grupo 1', colaborador: 'Daniel Souza', otimizacao: 100, tempo: 10, distorcoes: 50, desempenho: 100, participacao: 0, participacaoDescricao: '', proficiencia: 50 },
    { grupo: 'Grupo 2', colaborador: 'Eduarda Lima', otimizacao: 0, tempo: 2, distorcoes: 100, desempenho: 100, participacao: 100, participacaoDescricao: 'Curso de Liderança', proficiencia: 100 },
    { grupo: 'Grupo 2', colaborador: 'Felipe Alves', otimizacao: 50, tempo: 6, distorcoes: 50, desempenho: 100, participacao: 100, participacaoDescricao: 'Certificação PMP', proficiencia: 50 },
    { grupo: 'Grupo 2', colaborador: 'Gabriela Melo', otimizacao: 100, tempo: 4, distorcoes: 100, desempenho: 100, participacao: 0, participacaoDescricao: '', proficiencia: 0 },
    { grupo: 'Grupo 2', colaborador: 'Heitor Santos', otimizacao: 0, tempo: 7, distorcoes: 0, desempenho: 100, participacao: 100, participacaoDescricao: 'Projeto Y', proficiencia: 100 },
    { grupo: 'Grupo 3', colaborador: 'Isabela Rocha', otimizacao: 50, tempo: 9, distorcoes: 100, desempenho: 100, participacao: 0, participacaoDescricao: '', proficiencia: 50 },
    { grupo: 'Grupo 3', colaborador: 'João Mendes', otimizacao: 100, tempo: 12, distorcoes: 50, desempenho: 100, participacao: 100, participacaoDescricao: 'Curso de Gestão Ágil', proficiencia: 100 },
    { grupo: 'Grupo 3', colaborador: 'Laura Ferreira', otimizacao: 50, tempo: 5, distorcoes: 100, desempenho: 0, participacao: 0, participacaoDescricao: '', proficiencia: 0 },
    { grupo: 'Grupo 3', colaborador: 'Marcos Pinto', otimizacao: 100, tempo: 3, distorcoes: 0, desempenho: 100, participacao: 100, participacaoDescricao: 'Certificação ITIL', proficiencia: 100 },
    { grupo: 'Grupo 4', colaborador: 'Natália Cunha', otimizacao: 0, tempo: 11, distorcoes: 100, desempenho: 100, participacao: 100, participacaoDescricao: 'Projeto Z', proficiencia: 50 },
    { grupo: 'Grupo 4', colaborador: 'Otávio Castro', otimizacao: 100, tempo: 1, distorcoes: 0, desempenho: 100, participacao: 0, participacaoDescricao: '', proficiencia: 100 },
    { grupo: 'Grupo 4', colaborador: 'Patrícia Gomes', otimizacao: 50, tempo: 6, distorcoes: 100, desempenho: 100, participacao: 100, participacaoDescricao: 'Certificação Scrum', proficiencia: 0 },
    { grupo: 'Grupo 4', colaborador: 'Rafael Barbosa', otimizacao: 100, tempo: 8, distorcoes: 50, desempenho: 0, participacao: 0, participacaoDescricao: '', proficiencia: 50 },
    { grupo: 'Grupo 5', colaborador: 'Sofia Ribeiro', otimizacao: 100, tempo: 4, distorcoes: 0, desempenho: 100, participacao: 100, participacaoDescricao: 'Curso de Oratória', proficiencia: 100 },
    { grupo: 'Grupo 5', colaborador: 'Thiago Nogueira', otimizacao: 50, tempo: 9, distorcoes: 50, desempenho: 100, participacao: 0, participacaoDescricao: '', proficiencia: 0 },
    { grupo: 'Grupo 5', colaborador: 'Valentina Faria', otimizacao: 0, tempo: 2, distorcoes: 100, desempenho: 100, participacao: 100, participacaoDescricao: 'Projeto W', proficiencia: 100 },
    { grupo: 'Grupo 5', colaborador: 'William Azevedo', otimizacao: 100, tempo: 7, distorcoes: 0, desempenho: 100, participacao: 0, participacaoDescricao: '', proficiencia: 50 }
];

const initialNovoColaboradorState = {
  grupo: '',
  colaborador: '',
  otimizacao: 0,
  tempo: 0,
  distorcoes: 0,
  desempenho: 0,
  participacao: 0,
  participacaoDescricao: '',
  proficiencia: 0,
};

function calcularRanking(dados, limiteOrcamentario) {
    if (!dados) {
        return [];
    }
    const dadosComNotasCalculadas = dados.map(item => {
        const notaPonderada =
            item.otimizacao * 0.25 +
            item.distorcoes * 0.30 +
            item.desempenho * 0.20 +
            item.participacao * 0.15 +
            item.proficiencia * 0.10;
        return { ...item, notaPonderada: parseFloat(notaPonderada.toFixed(1)) };
    });

    return dadosComNotasCalculadas
        .sort((a, b) => {
            if (b.notaPonderada !== a.notaPonderada) {
                return b.notaPonderada - a.notaPonderada;
            }
            return b.tempo - a.tempo; // Tempo de casa como desempate
        })
        .map((item, index) => ({
            ...item,
            ranking: index + 1,
            contemplado: index < limiteOrcamentario,
        }));
}


export default function Home() {
  const [colaboradores, setColaboradores] = useState(exemploData);
  const [limiteOrcamentario, setLimiteOrcamentario] = useState(10);
  const [novoColaborador, setNovoColaborador] = useState(initialNovoColaboradorState);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const rankingData = calcularRanking(colaboradores, limiteOrcamentario);

  const handleClearData = () => {
    setColaboradores([]);
  };

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setNovoColaborador(prevState => ({
      ...prevState,
      [id]: id === 'grupo' || id === 'colaborador' || id === 'participacaoDescricao' ? value : Number(value)
    }));
  };

  const handleRadioChange = (id, value) => {
    setNovoColaborador(prevState => ({
      ...prevState,
      [id]: Number(value)
    }));
  };


  const handleAddColaborador = () => {
    setColaboradores(prevColaboradores => [...prevColaboradores, novoColaborador]);
    setNovoColaborador(initialNovoColaboradorState);
    setIsDialogOpen(false);
  };

  return (
    <div className="min-h-screen bg-blue-50 flex items-center justify-center p-4">
      <div className="container mx-auto max-w-7xl">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Regras de Avaliação de Progressão Salarial
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Sistema transparente e equitativo para concessão de níveis salariais
            baseado em critérios objetivos e mérito profissional
          </p>
        </header>

        <Tabs defaultValue="ranking" className="w-full">
          <TabsList className="grid w-full grid-cols-3 h-auto">
            <TabsTrigger value="regras">Regras</TabsTrigger>
            <TabsTrigger value="criterios">Critérios</TabsTrigger>
            <TabsTrigger value="ranking">Ranking</TabsTrigger>
          </TabsList>
          <TabsContent value="regras" className="mt-6">
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calculator />
                    Objetivo da Progressão Salarial
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p>
                    Estabelecer critérios claros, objetivos e equitativos para a
                    concessão de nível salarial, respeitando as limitações
                    orçamentárias e buscando evitar discrepâncias entre colaboradores de
                    mesma área e conhecimento técnico.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Critério Básico</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>
                  A progressão salarial fundamenta-se na gestão estratégica dos recursos, buscando a equidade entre os colaboradores e a otimização do orçamento disponível.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Metodologia de Cálculo</CardTitle>
                  <CardDescription>
                    Como é calculada a nota ponderada de cada colaborador
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="p-4 bg-muted rounded-lg mb-4">
                    <code className="text-sm text-muted-foreground break-words">
                      Nota Ponderada = (Otimização × 0.25) + (Distorções × 0.30) + (Desempenho × 0.20) + (Participação × 0.15) + (Proficiência × 0.10)
                    </code>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold">Otimização (25%)</h4>
                      <p className="text-muted-foreground text-sm">
                        A pontuação visa priorizar os colaboradores que estão no ciclo ideal para progressão. A nota é atribuída com base no tempo desde a última concessão de nível, seguindo uma pontuação decrescente: máxima para 12 meses, média para 6 meses e nula para recém-contemplados.
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold">Distorções (30%)</h4>
                      <p className="text-muted-foreground text-sm">
                        Este critério busca corrigir desequilíbrios salariais e promover a equidade. A nota é calculada com base na defasagem salarial do colaborador em comparação com seus pares — profissionais da mesma área e com até três anos de diferença no tempo de casa. Quanto maior a defasagem identificada, maior a pontuação.
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold">Desempenho (20%)</h4>
                      <p className="text-muted-foreground text-sm">
                        O desempenho é avaliado pelo GDR, sendo necessário atingir no mínimo 75% para ser elegível. Para garantir a equidade entre as equipes, as notas dos supervisores são normalizadas, de modo que o colaborador mais bem avaliado de cada grupo receba a mesma pontuação. Caso o candidato principal de um supervisor não atenda ao critério de 12 meses para otimização máxima, o supervisor pode optar por não indicá-lo, aumentando as chances de outros membros de sua equipe.
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold">Participação (15%)</h4>
                      <p className="text-muted-foreground text-sm">
                        Incentiva o desenvolvimento contínuo através da participação em cursos, certificações ou projetos estratégicos. A critério do gerente, e com base em justificativas práticas, o colaborador pode receber a totalidade dos pontos (15%) ou não, dependendo do valor agregado por suas iniciativas.
                      </p>
                    </div>
                     <div>
                      <h4 className="font-semibold">Proficiência e Autonomia (10%)</h4>
                      <p className="text-muted-foreground text-sm">
                        Avalia se o colaborador opera e atua com proficiência e autonomia em todas as suas áreas de responsabilidade, demonstrando domínio técnico e independência na execução de suas tarefas.
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold">Tempo de Casa (Critério de Desempate)</h4>
                      <p className="text-muted-foreground text-sm">
                        Valoriza a experiência e o comprometimento do colaborador com a instituição. Em caso de empate na nota ponderada, o colaborador com maior tempo de casa terá prioridade no ranking.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
          <TabsContent value="criterios" className="mt-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  icon: <Target />,
                  title: "Otimização",
                  weight: "25%",
                  desc: "A pontuação visa priorizar os colaboradores que estão no ciclo ideal para progressão. A nota é atribuída com base no tempo desde a última concessão de nível, seguindo uma pontuação decrescente: máxima para 12 meses, média para 6 meses e nula para recém-contemplados.",
                },
                {
                  icon: <LineChart />,
                  title: "Distorções entre pares",
                  weight: "30%",
                  desc: "Este critério busca corrigir desequilíbrios salariais e promover a equidade. A nota é calculada com base na defasagem salarial do colaborador em comparação com seus pares — profissionais da mesma área e com até três anos de diferença no tempo de casa. Quanto maior a defasagem identificada, maior a pontuação.",
                },
                {
                  icon: <Award />,
                  title: "Desempenho técnico e comportamental",
                  weight: "20%",
                  desc: "O desempenho é avaliado pelo GDR, sendo necessário atingir no mínimo 75% para ser elegível. As notas dos supervisores são normalizadas para garantir que o primeiro colocado de cada grupo tenha a mesma pontuação.",
                },
                {
                  icon: <BookOpen />,
                  title: "Participação em capacitações/projetos",
                  weight: "15%",
                  desc: "Incentiva o desenvolvimento contínuo. A pontuação é baseada na conclusão de cursos, obtenção de certificações ou participação em projetos estratégicos que agreguem valor à empresa.",
                },
                {
                  icon: <BrainCircuit />,
                  title: "Proficiência e Autonomia",
                  weight: "10%",
                  desc: "Avalia se o colaborador opera e atua com proficiência e autonomia em todas as suas áreas de responsabilidade, demonstrando domínio técnico e independência."
                },
                {
                  icon: <Users />,
                  title: "Tempo de casa",
                  weight: "Desempate",
                  desc: "Utilizado como critério de desempate caso dois ou mais colaboradores tenham a mesma nota ponderada final.",
                },
              ].map((item, index) => (
                <Card key={index}>
                  <CardHeader className="flex flex-row items-center justify-between">
                    <div className="flex items-center gap-3">
                      {item.icon}
                      <CardTitle className="text-base">{item.title}</CardTitle>
                    </div>
                    <Badge variant="outline">{item.weight}</Badge>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{item.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
          <TabsContent value="ranking" className="mt-6">
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex flex-col gap-4">
                    <div>
                      <CardTitle>Ranking Geral</CardTitle>
                      <CardDescription>
                        Ranking final baseado nas notas ponderadas, com indicação de
                        quem será contemplado.
                      </CardDescription>
                    </div>
                    <div className="flex flex-col space-y-2 w-full sm:w-auto">
                      <div className="grid w-full max-w-sm items-center gap-1.5">
                        <Label htmlFor="limite">Limite Orçamentário</Label>
                        <Input 
                          type="number" 
                          id="limite" 
                          value={limiteOrcamentario} 
                          onChange={(e) => setLimiteOrcamentario(Number(e.target.value))}
                          className="w-full sm:w-auto"
                        />
                      </div>
                      <div className="flex flex-col sm:flex-row gap-2">
                        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                          <DialogTrigger asChild>
                            <Button className="w-full sm:w-auto justify-center">
                              <Plus className="mr-2 h-4 w-4" />
                              Incluir Colaborador
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-h-[90vh] overflow-y-auto">
                            <DialogHeader>
                              <DialogTitle>Incluir Novo Colaborador</DialogTitle>
                            </DialogHeader>
                            <TooltipProvider>
                              <div className="grid gap-6 py-4">
                                <div className="grid grid-cols-4 items-center gap-4">
                                  <Label htmlFor="grupo" className="text-right">Grupo</Label>
                                  <Input id="grupo" value={novoColaborador.grupo} onChange={handleInputChange} className="col-span-3" />
                                </div>
                                <div className="grid grid-cols-4 items-center gap-4">
                                  <Label htmlFor="colaborador" className="text-right">Colaborador</Label>
                                  <Input id="colaborador" value={novoColaborador.colaborador} onChange={handleInputChange} className="col-span-3" />
                                </div>
                                <div className="grid grid-cols-4 items-center gap-4">
                                  <Label htmlFor="tempo" className="text-right">Tempo de Casa (anos)</Label>
                                  <Input id="tempo" type="number" value={novoColaborador.tempo} onChange={handleInputChange} className="col-span-3" />
                                </div>

                                <div className="space-y-2">
                                  <div className="flex items-center gap-2">
                                    <Label>Otimização</Label>
                                    <Tooltip>
                                      <TooltipTrigger asChild>
                                        <Info className="h-4 w-4 text-muted-foreground" />
                                      </TooltipTrigger>
                                      <TooltipContent>
                                        <p>Tempo desde a última contemplação por nível.</p>
                                      </TooltipContent>
                                    </Tooltip>
                                  </div>
                                  <RadioGroup onValueChange={(value) => handleRadioChange('otimizacao', value)} value={String(novoColaborador.otimizacao)} className="gap-2">
                                    <div className="flex items-center space-x-2">
                                      <RadioGroupItem value="100" id="otimizacao-100" />
                                      <Label htmlFor="otimizacao-100">12 meses (Nota 100)</Label>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                      <RadioGroupItem value="50" id="otimizacao-50" />
                                      <Label htmlFor="otimizacao-50">6 meses (Nota 50)</Label>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                      <RadioGroupItem value="0" id="otimizacao-0" />
                                      <Label htmlFor="otimizacao-0">0 ou 18 meses (Nota 0)</Label>
                                    </div>
                                  </RadioGroup>
                                </div>
                                
                                <div className="space-y-2">
                                  <div className="flex items-center gap-2">
                                    <Label>Distorções</Label>
                                     <Tooltip>
                                      <TooltipTrigger asChild>
                                        <Info className="h-4 w-4 text-muted-foreground" />
                                      </TooltipTrigger>
                                      <TooltipContent>
                                        <p>Defasagem salarial em relação aos pares.</p>
                                      </TooltipContent>
                                    </Tooltip>
                                  </div>
                                  <RadioGroup onValueChange={(value) => handleRadioChange('distorcoes', value)} value={String(novoColaborador.distorcoes)} className="gap-2">
                                    <div className="flex items-center space-x-2">
                                      <RadioGroupItem value="100" id="distorcoes-100" />
                                      <Label htmlFor="distorcoes-100">Existe par com 2 níveis ou mais acima (Nota 100)</Label>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                      <RadioGroupItem value="50" id="distorcoes-50" />
                                      <Label htmlFor="distorcoes-50">Existe par com 1 nível acima (Nota 50)</Label>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                      <RadioGroupItem value="0" id="distorcoes-0" />
                                      <Label htmlFor="distorcoes-0">Sem pares com níveis acima (Nota 0)</Label>
                                    </div>
                                  </RadioGroup>
                                </div>
                                
                                <div className="space-y-2">
                                  <div className="flex items-center gap-2">
                                    <Label>Desempenho</Label>
                                    <Tooltip>
                                      <TooltipTrigger asChild>
                                        <Info className="h-4 w-4 text-muted-foreground" />
                                      </TooltipTrigger>
                                      <TooltipContent>
                                        <p>Avaliação de desempenho (GDR).</p>
                                      </TooltipContent>
                                    </Tooltip>
                                  </div>
                                  <RadioGroup onValueChange={(value) => handleRadioChange('desempenho', value)} value={String(novoColaborador.desempenho)} className="gap-2">
                                    <div className="flex items-center space-x-2">
                                      <RadioGroupItem value="100" id="desempenho-100" />
                                      <Label htmlFor="desempenho-100">Acima ou igual a 75% (Nota 100)</Label>
                                    </div>
                                     <div className="flex items-center space-x-2">
                                      <RadioGroupItem value="0" id="desempenho-0" />
                                      <Label htmlFor="desempenho-0">Abaixo de 75% (Nota 0)</Label>
                                    </div>
                                  </RadioGroup>
                                </div>

                                <div className="space-y-2">
                                  <div className="flex items-center gap-2">
                                    <Label>Participação</Label>
                                    <Tooltip>
                                      <TooltipTrigger asChild>
                                        <Info className="h-4 w-4 text-muted-foreground" />
                                      </TooltipTrigger>
                                      <TooltipContent>
                                        <p>Participação em cursos, certificações ou projetos.</p>
                                      </TooltipContent>
                                    </Tooltip>
                                  </div>
                                  <RadioGroup onValueChange={(value) => handleRadioChange('participacao', value)} value={String(novoColaborador.participacao)} className="gap-2">
                                    <div className="flex items-center space-x-2">
                                      <RadioGroupItem value="100" id="participacao-100" />
                                      <Label htmlFor="participacao-100">Sim (Nota 100)</Label>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                      <RadioGroupItem value="0" id="participacao-0" />
                                      <Label htmlFor="participacao-0">Não (Nota 0)</Label>
                                    </div>
                                  </RadioGroup>
                                  {novoColaborador.participacao === 100 && (
                                    <div className="grid w-full gap-1.5 mt-2">
                                      <Label htmlFor="participacaoDescricao">Descreva qual:</Label>
                                      <Textarea 
                                        id="participacaoDescricao" 
                                        value={novoColaborador.participacaoDescricao} 
                                        onChange={handleInputChange}
                                      />
                                    </div>
                                  )}
                                </div>

                                <div className="space-y-2">
                                  <div className="flex items-center gap-2">
                                    <Label>Proficiência e Autonomia</Label>
                                    <Tooltip>
                                      <TooltipTrigger asChild>
                                        <Info className="h-4 w-4 text-muted-foreground" />
                                      </TooltipTrigger>
                                      <TooltipContent>
                                        <p>Atua com domínio técnico e independência.</p>
                                      </TooltipContent>
                                    </Tooltip>
                                  </div>
                                  <RadioGroup onValueChange={(value) => handleRadioChange('proficiencia', value)} value={String(novoColaborador.proficiencia)} className="gap-2">
                                    <div className="flex items-center space-x-2">
                                      <RadioGroupItem value="100" id="proficiencia-100" />
                                      <Label htmlFor="proficiencia-100">Sim (Nota 100)</Label>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                      <RadioGroupItem value="50" id="proficiencia-50" />
                                      <Label htmlFor="proficiencia-50">Parcialmente (Nota 50)</Label>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                      <RadioGroupItem value="0" id="proficiencia-0" />
                                      <Label htmlFor="proficiencia-0">Não (Nota 0)</Label>
                                    </div>
                                  </RadioGroup>
                                </div>
                              </div>
                            </TooltipProvider>
                            <DialogFooter>
                              <DialogClose asChild>
                                <Button type="button" variant="secondary">Cancelar</Button>
                              </DialogClose>
                              <Button onClick={handleAddColaborador}>Adicionar</Button>
                            </DialogFooter>
                          </DialogContent>
                        </Dialog>

                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button variant="destructive" className="w-full sm:w-auto justify-center">
                              <Trash2 className="mr-2 h-4 w-4" />
                              Limpar Tabela
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Você tem certeza?</AlertDialogTitle>
                              <AlertDialogDescription>
                                Essa ação não pode ser desfeita. Isso irá remover permanentemente todos os dados da tabela.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancelar</AlertDialogCancel>
                              <AlertDialogAction onClick={handleClearData}>Confirmar</AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="w-[80px]">Ranking</TableHead>
                          <TableHead>Grupo</TableHead>
                          <TableHead>Colaborador</TableHead>
                          <TableHead>Participação</TableHead>
                          <TableHead>Nota Ponderada</TableHead>
                          <TableHead>Tempo de Casa (anos)</TableHead>
                          <TableHead>Status</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {rankingData.map((item) => (
                          <TableRow
                            key={item.ranking}
                            className={item.contemplado ? "row-contemplado" : "row-nao-contemplado"}
                          >
                            <TableCell className="font-bold">#{item.ranking}</TableCell>
                            <TableCell>{item.grupo}</TableCell>
                            <TableCell>{item.colaborador}</TableCell>
                            <TableCell>{item.participacaoDescricao}</TableCell>
                            <TableCell className="font-bold">{item.notaPonderada}</TableCell>
                            <TableCell>{item.tempo}</TableCell>
                            <TableCell>
                              {item.contemplado ? (
                                <Badge className="bg-green-600 hover:bg-green-700 text-white">
                                  Contemplado
                                </Badge>
                              ) : (
                                <Badge variant="destructive">
                                  Não Contemplado
                                </Badge>
                              )}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Seção para Dados Reais</CardTitle>
                  <CardDescription>
                    Esta seção será utilizada para inserir os dados reais dos
                    colaboradores quando disponíveis
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <h4 className="font-semibold mb-2">
                    Instruções para Preenchimento:
                  </h4>
                  <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                    <li>
                      Substitua os dados de exemplo pelos dados reais dos
                      colaboradores
                    </li>
                    <li>Mantenha a mesma estrutura de colunas</li>
                    <li>
                      O critério "Tempo de Casa" será usado automaticamente para desempate
                    </li>
                    <li>
                      Defina o limite orçamentário (número de colaboradores que
                      podem ser contemplados)
                    </li>
                    <li>
                      Execute novamente o script de cálculo para gerar o ranking
                      atualizado
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
