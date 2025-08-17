import { Mountain } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { UploadDataForm } from "@/components/upload-data-form";
import { EvaluationResults } from "@/components/evaluation-results";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="flex items-center h-16 px-4 border-b shrink-0 md:px-6">
        <div className="flex items-center gap-2">
          <Mountain className="w-6 h-6" />
          <span className="text-lg font-semibold">MeritRank</span>
        </div>
      </header>
      <main className="flex-1 p-4 md:p-8 lg:p-10">
        <Tabs defaultValue="evaluation" className="w-full max-w-4xl mx-auto">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="evaluation">Resultados da Avaliação</TabsTrigger>
            <TabsTrigger value="upload">Enviar Dados</TabsTrigger>
          </TabsList>
          <TabsContent value="evaluation" className="mt-6">
            <EvaluationResults />
          </TabsContent>
          <TabsContent value="upload" className="mt-6">
            <UploadDataForm />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
