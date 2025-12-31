'use client';

import NavBar from "@/components/navBar";
import CardExperiencia from "../../components/cardExperiencia";
import CardHabilidade from "../../components/cardHabilidade";
import CardCurso from "../../components/cardCursos";
import {
  IconBrandDocker,
  IconBrandCSharp,
  IconBrandMysql,
  IconBrandPhp,
  IconBrandReact,
  IconBrandNextjs,
  IconBrandJavascript,
  IconBrandNodejs,
  IconBrandTailwind,
  IconCode,
  IconSchool,
  IconUser,
  IconDeviceDesktopSearch,
  IconAward
} from "@tabler/icons-react";
import { motion, Variants, easeOut } from "framer-motion";

const sectionVariants: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easeOut } },
};

export default function Curriculo() {
  return (
    <div className="flex bg-slate-900 text-slate-200 min-h-screen">
      <NavBar />
      <main className="flex-1 p-8 md:p-12 lg:p-16 overflow-auto">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl md:text-5xl font-bold mb-8 text-blue-400"
        >
          Currículo
        </motion.h1>

        <motion.section
          variants={sectionVariants}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.6, ease: easeOut, delay: 0 }}
          className="bg-slate-800 p-6 md:p-8 rounded-lg shadow-xl mb-8 border border-slate-700"
        >
          <div className="flex items-center gap-4 mb-4">
            <IconUser size={28} className="text-slate-400" />
            <h2 className="text-2xl font-semibold">Sobre Mim</h2>
          </div>
          <p className="text-slate-300 leading-relaxed">
            Olá, meu nome é Pedro Henrique Galvão Loureiro. Sou um desenvolvedor web apaixonado por criar soluções inovadoras e eficientes. Com experiência em tecnologias como **C#*, *DotNet**, *Next.js**, **React** e **JavaScript**, estou sempre buscando aprender e aprimorar minhas habilidades.
          </p>
        </motion.section>

        <motion.section
          variants={sectionVariants}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.6, ease: easeOut, delay: 0.1 }}
          className="bg-slate-800 p-6 md:p-8 rounded-lg shadow-xl mb-8 border border-slate-700"
        >
          <div className="flex items-center gap-4 mb-4">
            <IconCode size={28} className="text-slate-400" />
            <h2 className="text-2xl font-semibold">Experiência Profissional</h2>
          </div>
          <div className="space-y-6">
             <CardExperiencia
              titulo="Desenvolvedor Web Júnior"
              empresa="Vittal Web"
              duracao="5 Meses"
              descricao="Atuei em uma empresa de automação e desenvolvimento de sistemas, com foco na criação de fluxos automatizados utilizando a plataforma n8n, integração de APIs de diferentes serviços e desenvolvimento de dashboards interativos para visualização e análise de dados."
              tecnologias={["JavaScript", "TS", "MySQL", "HTML", "Css", "N8N", "Supabase", "Linux(Servidores Vps)"]}
            />
            <CardExperiencia
              titulo="Desenvolvedor Web Júnior"
              empresa="Teiú Indústria e Comércio Ltda"
              duracao="7 Meses"
              descricao="Atuei na criação e otimização de sistemas internos para a empresa, focado no desenvolvimento e implementação de soluções para aprimorar processos. Utilizei tecnologias como **JavaScript**, **PHP**, **MySQL**, **HTML** e **CSS**, sempre buscando inovação e eficiência."
              tecnologias={["JavaScript", "PHP", "MySQL", "HTML", "Css"]}
            />
            <CardExperiencia
              titulo="Auxiliar Administrativo"
              empresa="Motech"
              duracao="4 Meses"
              descricao="Responsável pelo controle de estoque e pela organização das documentações de entrada e saída de materiais e produtos. Minhas atividades envolviam a gestão e o acompanhamento do fluxo de materiais, garantindo o correto registro e a movimentação de produtos."
              tecnologias={["Excel", "PowerPoint"]}
            />
            <CardExperiencia
              titulo="Analista de TI (Estágio)"
              empresa="Embasa"
              duracao="1 Ano"
              descricao="Atuei na manutenção e suporte dos sistemas de hardware e software dos computadores da empresa. Minha função envolvia garantir o bom funcionamento das estações de trabalho e solucionar problemas técnicos, assegurando a continuidade das operações diárias."
              tecnologias={["Hardware", "Software"]}
            />
          </div>
        </motion.section>

        <motion.section
          variants={sectionVariants}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.6, ease: easeOut, delay: 0.2 }}
          className="bg-slate-800 p-6 md:p-8 rounded-lg shadow-xl mb-8 border border-slate-700"
        >
          <div className="flex items-center gap-4 mb-4">
            <IconDeviceDesktopSearch size={28} className="text-slate-400" />
            <h2 className="text-2xl font-semibold">Habilidades</h2>
          </div>
          <div className="flex flex-wrap gap-4 md:gap-6">
            <CardHabilidade icone={IconBrandDocker} texto="Docker" />
            <CardHabilidade icone={IconBrandCSharp} texto="C#/.NET" />
            <CardHabilidade icone={IconBrandMysql} texto="MySQL" />
            <CardHabilidade icone={IconBrandPhp} texto="PHP" />
            <CardHabilidade icone={IconBrandReact} texto="React" />
            <CardHabilidade icone={IconBrandNextjs} texto="Next.js" />
            <CardHabilidade icone={IconBrandJavascript} texto="JavaScript" />
            <CardHabilidade icone={IconBrandNodejs} texto="Node.js" />
            <CardHabilidade icone={IconBrandTailwind} texto="Tailwind CSS" />
          </div>
        </motion.section>

        <motion.section
          variants={sectionVariants}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.6, ease: easeOut, delay: 0.3 }}
          className="bg-slate-800 p-6 md:p-8 rounded-lg shadow-xl mb-8 border border-slate-700"
        >
          <div className="flex items-center gap-4 mb-4">
            <IconAward size={28} className="text-slate-400" />
            <h2 className="text-2xl font-semibold">Cursos e Certificações</h2>
          </div>
          <div className="space-y-6">
            <CardCurso
              titulo="Formação HTML e CSS"
              instituicao="Alura"
              descricao="Conteúdo abrange ambientes de desenvolvimento, estrutura de arquivos e tags, semântica e acessibilidade."
              tecnologias={["HTML", "CSS"]}
            />
            <CardCurso
              titulo="Formação JavaScript"
              instituicao="Alura"
              descricao="Formação completa em JavaScript, desde os conceitos básicos até tópicos avançados."
              tecnologias={["JavaScript"]}
            />
            <CardCurso
              titulo="Formação React"
              instituicao="Alura"
              descricao="Formação completa em React, explorando a criação de componentes, gerenciamento de estado e bibliotecas para a construção de interfaces modernas."
              tecnologias={["React", "Next.js"]}
            />
            <CardCurso
              titulo="Spring Boot: Desenvolvendo uma API"
              instituicao="Alura"
              descricao="Curso focado no desenvolvimento de APIs RESTful usando o framework Spring Boot."
              tecnologias={["Java", "Spring Boot"]}
            />
            <CardCurso
              titulo="Bootcamp Python"
              instituicao="DIO"
              descricao="Bootcamp intensivo com foco em Python e suas principais aplicações, abordando desde os fundamentos da linguagem até frameworks e bibliotecas."
              tecnologias={["Python"]}
            />
          </div>
        </motion.section>

        <motion.section
          variants={sectionVariants}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.6, ease: easeOut, delay: 0.4 }}
          className="bg-slate-800 p-6 md:p-8 rounded-lg shadow-xl border border-slate-700"
        >
          <div className="flex items-center gap-4 mb-4">
            <IconSchool size={28} className="text-slate-400" />
            <h2 className="text-2xl font-semibold">Formação Acadêmica</h2>
          </div>
          <div className="space-y-4">
            <div>
              <h3 className="text-xl font-bold text-blue-300">Ensino Médio Completo</h3>
              <p className="text-sm text-slate-400 italic">Concluído</p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-blue-300">Engenharia da Computação</h3>
              <p className="text-slate-300">UNINASSAU</p>
              <p className="text-sm text-slate-400 italic">Cursando: 8/8</p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-blue-300">Análise e Desenvolvimento de Sistemas</h3>
              <p className="text-slate-300">UESB</p>
              <p className="text-sm text-slate-400 italic">Cursando: 2/5</p>
            </div>
          </div>
        </motion.section>
      </main>
    </div>
  );
}
