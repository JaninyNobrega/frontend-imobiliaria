import { FeatureCard } from '../../../components/ui/FeatureCard'
import { Video, MessageSquare, User, Bot, Image as ImageIcon } from 'lucide-react'

export default function BrokerIAPage() {
  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <h1 className="text-4xl font-bold text-slate-900">Broker IA</h1>
      <p className="mt-2 text-slate-600">
        Aumente sua produtividade com ferramentas de inteligência artificial integradas.
      </p>

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
        <FeatureCard
          href="/dashboard/broker-ia/gerador-roteiro"
          icon={Video}
          title="Gerador de Roteiro"
          description="Crie roteiros de vídeos personalizados com base no objetivo da sua campanha — anúncios, conteúdos institucionais e muito mais."
        />

        <FeatureCard
          href="/dashboard/broker-ia/gerador-legenda"
          icon={MessageSquare}
          title="Gerador de Legenda"
          muted
          description="Gere legendas prontas para uso em redes sociais, adaptadas à sua persona, estilo e objetivo."
        />

        <FeatureCard
          href="/dashboard/broker-ia/gerador-bio"
          icon={User}
          title="Gerador de Bio"
          muted
          description="Crie uma bio profissional e otimizada para aumentar sua autoridade e conectar melhor com seu público."
        />

        <FeatureCard
          href="/dashboard/broker-ia/fale-com-a-ia"
          icon={Bot}
          title="Fale com a IA"
          description="Tire dúvidas sobre empreendimentos, estratégias de vendas e atendimento. Sua assistente inteligente disponível 24h."
        />
        <FeatureCard
          href="/dashboard/broker-ia/gerador-imagem"
          icon={ImageIcon}
          title="Gerador de Imagem"
          muted
          description="Melhore suas fotos de perfil e crie imagens profissionais com IA para se destacar nas redes sociais."
        />
      </div>
    </div>
  )
}
