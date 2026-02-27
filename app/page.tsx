import { Subtitle } from "@/components/subtitle";
import { Title } from "@/components/title";
import Link from "next/link";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
} from "@/components/ui/breadcrumb";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-4">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbPage>Home</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <header
          className={
            "bg-slate-700 shadow-slate-900 rounded-xl min-h-32 sm:h-48 flex flex-col justify-end items-start px-5 sm:px-10 py-4 shadow-sm"
          }
        >
          <div className="flex flex-col items-start">
            <Title title={`Desarrollo de Software`} className="text-slate-100" />
          </div>
        </header>
        <Subtitle title={`Mis Cursos`} />
        <Link
          href="/algorithm_design"
          className="flex items-center gap-4 bg-white border border-slate-200 rounded-xl p-4 shadow-sm hover:shadow-md hover:border-sky-300 transition-all"
        >
          <div className="h-10 w-10 aspect-square rounded-sm bg-sky-100 flex items-center justify-center shrink-0">
            <span className="text-sky-700 font-bold text-xs">0546</span>
          </div>
          <div className="leading-none">
            <p className="font-semibold text-slate-800">Diseño de Algoritmos</p>
            <p className="text-sm text-slate-500">2026 &bull; 1T</p>
          </div>
        </Link>
      </div>
    </main>
  );
}
