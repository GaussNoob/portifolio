import {
  IconBrandPython,
  IconBrandNextjs,
  IconBrandNodejs,
  IconBrandJavascript,
  IconBrandCSharp,
  IconBrandMysql,
  IconBrandReactNative,
  IconBrandHtml5,
  IconBrandCss3,
  IconLetterJSmall,
  IconTool,
  TablerIcon,
} from "@tabler/icons-react";

export const techIcons: Record<string, TablerIcon> = {
  Python: IconBrandPython,
  "Next.js": IconBrandNextjs,
  "Node.js": IconBrandNodejs,
  JavaScript: IconBrandJavascript,
  "C#": IconBrandCSharp,
  Mysql: IconBrandMysql,
  "React Native": IconBrandReactNative,
  HTML: IconBrandHtml5,
  CSS: IconBrandCss3,
  Java: IconLetterJSmall,
  default: IconTool,
};


export interface Projeto {
  titulo: string;
  descricao: string;
  tecnologias?: string[];
  link?: string;
}
export const projetos: Projeto[]= [
  {
    titulo: "Chatbot-com-Next.js-e-Ollama",
    descricao:
      "Este projeto é um chatbot desenvolvido com Next.js 15 que utiliza a API do Ollama para processamento de linguagem natural, permitindo interações em tempo real com qualquer modelo de IA disponível no Ollama (por padrão, configurado para deepseek-r1). A interface é responsiva, com uma janela de chat que exibe mensagens do usuário e do bot, suporte a streaming de respostas e um design moderno com Tailwind CSS. Observação: O histórico de mensagens não é salvo em um banco de dados ou armazenamento persistente; as mensagens são mantidas apenas em memória durante a sessão atual. ",
    tecnologias: ["Next.js", "Ollama", "TS", "HTML", "CSS", "TSX"],
    link: "https://github.com/GaussNoob/Chatbot-com-Next.js-e-Ollama",
  },
  {
    titulo: "Chatbot-Discord-Com-Ollama",
    descricao:
      "Este projeto é um chatbot para o Discord desenvolvido com JavaScript e a biblioteca discord.js, integrado à API do Ollama para processamento de linguagem natural. O bot responde a comandos enviados em canais do Discord, utilizando qualquer modelo de IA disponível no Ollama (por padrão, configurado para deepseek-r1, com llama2 como fallback). As respostas são processadas em tempo real via streaming, e a configuração do bot é feita por meio do arquivo .env. Observação: O histórico de mensagens não é salvo em um banco de dados ou armazenamento persistente; as mensagens são processadas apenas durante a interação atual.",
    tecnologias: ["JavaScript", "Ollama", "HTML", "CSS"],
    link: "https://github.com/GaussNoob/Chatbot-Discord-Com-Ollama",
  },
  {
    titulo: "Api Controle De Estoque",
    descricao: "Api contruida com c# para manipular entrada e saida de estoques",
    tecnologias: ["C#", "Dotnet", "Mysql"],
    link: "https://github.com/GaussNoob/ApiControleEntradaESaida",
  },
  {
    titulo: "Api Banco",
    descricao:
      "Api contruida com c# gerenciar limite, saldo e tentar simular um banco, esta incompleta ainda",
    tecnologias: ["C#", "Dotnet", "Mysql"],
    link: "https://github.com/GaussNoob/ApiBanco",
  },
  {
    titulo: "Api Pokemon",
    descricao:
      "Api contruida com c# para adicionar listar e deletar pokemons ",
    tecnologias: ["C#", "Dotnet", "Mysql"],
    link: "https://github.com/GaussNoob/PokemonApi-C-",
  },
  {
    titulo: "Script Intalacao Softwares",
    descricao:
      "Esse script foi desenvolvido devido a uma necessidade minha de instalar pacotes no linux, passei por vários sistemas em busca de testar e achar o sistema adequado pra mim, pretendo fazer implementações futuramente ",
    tecnologias: ["Python"],
    link: "https://github.com/GaussKd0/Script_Intalacao_Softwares_Linux",
  },
  {
    titulo: "RPG",
    descricao: " A base para um rpg de texto em java",
    tecnologias: ["Java"],
    link: "https://github.com/GaussKd0/RPG",
  },
  {
    titulo: "Api-Consumo-De-Livros",
    descricao:
      "Uma api rest muito simples de consumo de livros, sem a utilização de muitas ferramentas como Orm, framework, etc. para utilização dessa api sera necessario apenas instalar o flask, o fremework que eu utilizei pra construir minha api com python ",
    tecnologias: ["Python", "Flask", "JavaScript", "HTML", "CSS"],
    link: "https://github.com/GaussKd0/api-rest-consumo-de-livros-python",
  },
  {
    titulo: "Saiyan Game Center",
    descricao: "É um app de loja de games criado com react native ",
    tecnologias: ["React Native", "JavaScript", "HTML", "CSS"],
    link: "https://github.com/GaussKd0/ProjetoFaculdadeReactNative",
  },
  {
    titulo: "Postagem De Desenhos",
    descricao:
      "Um app feito com react native para publicar desenhos, semelhante ao instagram, porem visualmente apenas.",
    tecnologias: ["React Native", "JavaScript", "HTML", "CSS"],
    link: "https://github.com/GaussKd0/ReactNativeProjeto2/tree/main",
  },
];
