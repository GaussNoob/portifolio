import Link from "next/link";
import { ElementType } from "react";

interface PropsItem {
  icone: ElementType;
  texto: string;
  url: string;
}

export default function NavBarItem({ icone: Icon, texto, url }: PropsItem) {
  return (
    <Link
      href={url}
      className="flex items-center gap-3 px-4 py-3 text-slate-200 hover:bg-slate-700 transition-colors duration-200 rounded-md hover:hover:scale-105 border-b-1 border-slate-700"
    >
      <Icon size={20} className="text-slate-400" />
      <span className="text-sm font-medium">{texto}</span>
    </Link>
  );
}
