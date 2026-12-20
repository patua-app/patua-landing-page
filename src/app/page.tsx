import { Building2, HeartHandshake, ShieldCheck, Stethoscope } from "lucide-react";

const audiences = [
  {
    title: "Tutores",
    description:
      "Histórico completo, vacinas declaradas, lembretes de reforço e linha do tempo do seu pet.",
    cta: "Baixar o app",
    href: "#contato",
    icon: Stethoscope,
  },
  {
    title: "Compra e adoção",
    description:
      "Vitrines separadas para adoção e venda regularizada, com transparência documental.",
    cta: "Explorar vitrines",
    href: "#confianca",
    icon: HeartHandshake,
  },
  {
    title: "Cruzamento responsável",
    description:
      "Match mútuo, chat dedicado, agenda de encontros e registro de gravidez e ninhadas.",
    cta: "Entrar na lista",
    href: "#contato",
    icon: ShieldCheck,
  },
  {
    title: "Estabelecimentos (CNPJ)",
    description:
      "Organize plantel, licenças, microchips e documentos exigidos para venda regularizada em SP.",
    cta: "Ver planos empresariais",
    href: "#planos",
    icon: Building2,
  },
];

export default function HomePage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-200 pb-6">
        <span className="text-xl font-bold tracking-tight">Patuá</span>
        <nav className="flex flex-wrap gap-6 text-sm text-stone-600">
          <a href="#publicos" className="hover:text-stone-900">
            Para quem é
          </a>
          <a href="#confianca" className="hover:text-stone-900">
            Privacidade e regras
          </a>
          <a href="#planos" className="hover:text-stone-900">
            Planos
          </a>
          <a href="#contato" className="hover:text-stone-900">
            Contato
          </a>
        </nav>
      </header>

      <section className="py-16">
        <p className="text-sm font-medium uppercase tracking-wide text-emerald-700">
          Operação comercial inicial: São Paulo (SP)
        </p>
        <h1 className="mt-4 max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">
          Histórico, saúde e conexões responsáveis para cães e gatos.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-stone-600">
          No MVP, os registros médicos e vacinas são declarados pelo tutor e o
          aplicativo não processa pagamentos. Venda de ninhadas é habilitada
          apenas para estabelecimentos com CNPJ e documentação validada.
        </p>
      </section>

      <section id="publicos" className="grid gap-6 py-8 md:grid-cols-2">
        {audiences.map((item) => {
          const Icon = item.icon;
          return (
            <article
              key={item.title}
              className="rounded-xl border border-stone-200 bg-white p-6"
            >
              <Icon className="h-6 w-6 text-emerald-700" aria-hidden="true" />
              <h2 className="mt-4 text-xl font-semibold">{item.title}</h2>
              <p className="mt-2 text-sm text-stone-600">{item.description}</p>
              <a
                href={item.href}
                className="mt-4 inline-block text-sm font-medium text-emerald-700 hover:underline"
              >
                {item.cta}
              </a>
            </article>
          );
        })}
      </section>

      <section
        id="confianca"
        className="mt-10 rounded-xl border border-stone-200 bg-white p-8"
      >
        <h2 className="text-2xl font-semibold">Privacidade, confiança e denúncias</h2>
        <ul className="mt-4 space-y-2 text-sm text-stone-700">
          <li>Endereço residencial e dados médicos permanecem privados por padrão.</li>
          <li>Vitrines de adoção e venda ficam sempre separadas.</li>
          <li>Transferência de tutor inclui histórico completo e confirmação dupla.</li>
          <li>Denúncias têm sigilo do denunciante e revisão humana com contestação.</li>
        </ul>
      </section>

      <section
        id="planos"
        className="mt-10 rounded-xl border border-stone-200 bg-white p-8"
      >
        <h2 className="text-2xl font-semibold">Planos empresariais</h2>
        <p className="mt-2 text-sm text-stone-600">
          Assinaturas por faixa de animais ativos e gestão documental para canis e
          estabelecimentos similares estão em definição antes da abertura comercial.
        </p>
      </section>

      <footer
        id="contato"
        className="mt-16 flex flex-wrap justify-between gap-4 border-t border-stone-200 pt-6 text-sm text-stone-600"
      >
        <span>Patuá (MVP)</span>
        <div className="flex flex-wrap gap-6">
          <a href="#confianca" className="hover:text-stone-900">
            Termos de uso
          </a>
          <a href="#confianca" className="hover:text-stone-900">
            Privacidade (LGPD)
          </a>
          <a href="#confianca" className="hover:text-stone-900">
            Regras de anúncios
          </a>
          <a href="mailto:contato@patua.local" className="hover:text-stone-900">
            Suporte
          </a>
        </div>
      </footer>
    </main>
  );
}
