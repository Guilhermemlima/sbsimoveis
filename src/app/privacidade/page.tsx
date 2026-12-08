import type { Metadata } from 'next';
import Link from 'next/link';
import { Mail, Phone, MapPin } from 'lucide-react';
import { getAppSettings } from '@/lib/settings';

export const metadata: Metadata = {
  title: 'Política de Privacidade | SBS Imóveis',
  description:
    'Como a SBS Imóveis coleta, usa, compartilha e protege os dados pessoais de quem usa o site, em conformidade com a LGPD.',
};

// Data da ultima revisao do texto. Trocar sempre que o conteudo mudar: a
// Meta e a LGPD esperam que a pagina diga desde quando a politica vale.
const ATUALIZADO_EM = '8 de dezembro de 2026';

function Secao({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <section className="mb-10">
      <h2 className="font-display text-2xl font-bold text-navy-950 mb-4">{titulo}</h2>
      <div className="space-y-4 text-gray-700 leading-relaxed">{children}</div>
    </section>
  );
}

export default async function PrivacidadePage() {
  const settings = await getAppSettings();

  return (
    <div className="min-h-screen bg-white">
      <section className="bg-noise-navy text-white py-16 md:py-20">
        <div className="container mx-auto px-4 max-w-3xl animate-fade-in-up">
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Política de <span className="text-gradient-gold">Privacidade</span>
          </h1>
          <p className="text-lg text-navy-100">
            Esta página explica quais dados pessoais a {settings.company_name} coleta,
            por que coleta, com quem compartilha e o que você pode pedir a qualquer momento.
          </p>
          <p className="mt-4 text-sm text-navy-200">Última atualização: {ATUALIZADO_EM}</p>
        </div>
      </section>

      <section className="py-14">
        <div className="container mx-auto px-4 max-w-3xl">
          <Secao titulo="1. Quem é o responsável pelos seus dados">
            <p>
              O controlador dos dados tratados neste site é a {settings.company_name},
              estabelecida em {settings.company_address}. Qualquer dúvida ou pedido sobre
              privacidade pode ser enviado pelos canais da seção 9.
            </p>
          </Secao>

          <Secao titulo="2. Quais dados coletamos">
            <p>
              <strong className="text-navy-950">Dados que você nos informa.</strong> Nome,
              e-mail, telefone, assunto e o conteúdo da mensagem quando você usa o formulário
              de contato, clica em &ldquo;Tenho interesse&rdquo; em um imóvel ou fala conosco
              pelo WhatsApp. No caso de clientes, proprietários, inquilinos e fiadores com
              contrato ativo, também tratamos os dados necessários à negociação e à locação,
              como CPF ou CNPJ, endereço, documentos e dados bancários para repasse.
            </p>
            <p>
              <strong className="text-navy-950">Dados de acesso.</strong> Endereço IP, tipo de
              navegador, páginas visitadas e data e hora do acesso, registrados automaticamente
              para manter o site funcionando e seguro.
            </p>
            <p>
              <strong className="text-navy-950">Dados de autenticação.</strong> Para corretores,
              funcionários e clientes com área restrita, guardamos e-mail e uma versão
              criptografada da senha. Nunca guardamos sua senha em texto legível.
            </p>
            <p>Não coletamos dados de crianças e adolescentes de forma intencional.</p>
          </Secao>

          <Secao titulo="3. Por que usamos esses dados">
            <ul className="list-disc pl-6 space-y-2">
              <li>Responder ao seu contato e apresentar imóveis que correspondam ao seu interesse.</li>
              <li>Conduzir negociações de compra, venda e locação e cumprir os contratos firmados.</li>
              <li>Emitir cobranças, repasses e documentos exigidos por lei.</li>
              <li>Manter o site no ar, prevenir fraude e proteger as contas de acesso.</li>
              <li>Cumprir obrigações legais, fiscais e regulatórias.</li>
            </ul>
            <p>
              As bases legais que usamos são as da Lei Geral de Proteção de Dados (Lei
              13.709/2018): execução de contrato e procedimentos preliminares a ele,
              cumprimento de obrigação legal, legítimo interesse e, quando for o caso,
              o seu consentimento.
            </p>
          </Secao>

          <Secao titulo="4. Com quem compartilhamos">
            <p>
              Não vendemos seus dados. Compartilhamos apenas o necessário e apenas com:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                Prestadores de serviço que sustentam a operação do site, como hospedagem,
                banco de dados, envio de e-mail e assinatura eletrônica de contratos.
              </li>
              <li>
                A Meta Platforms, quando você escolhe falar conosco pelo WhatsApp, pelo
                Facebook ou pelo Instagram. Nesse caso o tratamento da conversa também
                segue as políticas da própria Meta.
              </li>
              <li>
                Proprietários, inquilinos, fiadores e demais partes de um mesmo contrato,
                na medida exigida pela negociação.
              </li>
              <li>
                Autoridades públicas, quando houver ordem judicial ou obrigação legal.
              </li>
            </ul>
          </Secao>

          <Secao titulo="5. Por quanto tempo guardamos">
            <p>
              Mensagens de contato que não viram negociação são mantidas por até 2 anos.
              Dados ligados a contratos são mantidos pelo prazo do contrato e, depois dele,
              pelos prazos legais de guarda fiscal e prescricional, em regra 5 anos. Depois
              disso os dados são apagados ou anonimizados.
            </p>
          </Secao>

          <Secao titulo="6. Cookies">
            <p>
              Usamos cookies necessários ao funcionamento do site, em especial para manter
              sua sessão aberta depois do login. Sem eles a área restrita não funciona. Você
              pode bloquear cookies nas configurações do seu navegador, ciente de que isso
              pode impedir o acesso à sua conta.
            </p>
          </Secao>

          <Secao titulo="7. Segurança">
            <p>
              Os dados trafegam por conexão criptografada (HTTPS) e ficam em servidores com
              controle de acesso. Dentro do sistema, cada pessoa vê apenas o que a sua função
              permite. Nenhum sistema é totalmente imune, mas mantemos medidas técnicas e
              administrativas compatíveis com os riscos do nosso serviço e comunicamos
              incidentes relevantes na forma da lei.
            </p>
          </Secao>

          <Secao titulo="8. Seus direitos">
            <p>A LGPD garante a você, a qualquer momento e sem custo, o direito de:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Confirmar se tratamos dados seus e acessar esses dados.</li>
              <li>Corrigir dados incompletos, inexatos ou desatualizados.</li>
              <li>
                Pedir a anonimização, o bloqueio ou a eliminação de dados desnecessários ou
                tratados em desconformidade com a lei.
              </li>
              <li>Pedir a portabilidade dos dados a outro fornecedor.</li>
              <li>Revogar o consentimento, quando o tratamento se basear nele.</li>
              <li>Se opor a um tratamento e pedir informação sobre com quem compartilhamos.</li>
            </ul>
          </Secao>

          <Secao titulo="9. Como pedir exclusão dos seus dados">
            <p>
              Para solicitar a exclusão dos seus dados, ou exercer qualquer outro direito da
              seção 8, escreva para{' '}
              <a
                href={`mailto:${settings.company_email}?subject=${encodeURIComponent('Exclusão de dados pessoais')}`}
                className="font-semibold text-navy-900 underline decoration-gold-400 underline-offset-4 hover:text-gold-600"
              >
                {settings.company_email}
              </a>{' '}
              com o assunto &ldquo;Exclusão de dados pessoais&rdquo;, informando o nome e o
              e-mail ou telefone que você usou conosco.
            </p>
            <p>
              Respondemos em até 15 dias. Se alguma informação precisar ser mantida por
              obrigação legal, dizemos qual é e por quanto tempo.
            </p>
            <div className="mt-6 rounded-xl border border-gray-200 bg-gray-50 p-6">
              <h3 className="font-semibold text-navy-950 mb-3">Fale com a gente</h3>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-gold-600 flex-shrink-0" />
                  <a href={`mailto:${settings.company_email}`} className="hover:text-navy-950">
                    {settings.company_email}
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-gold-600 flex-shrink-0" />
                  <a href={`tel:+${settings.whatsapp_number}`} className="hover:text-navy-950">
                    {settings.company_phone}
                  </a>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 mt-0.5 text-gold-600 flex-shrink-0" />
                  <span>{settings.company_address}</span>
                </div>
              </div>
            </div>
          </Secao>

          <Secao titulo="10. Mudanças nesta política">
            <p>
              Podemos atualizar este texto para refletir mudanças no serviço ou na legislação.
              A data da última revisão fica sempre no topo da página. Mudanças relevantes são
              comunicadas pelos canais de contato que você nos informou.
            </p>
          </Secao>

          <div className="border-t border-gray-200 pt-8">
            <Link
              href="/contato"
              className="inline-flex items-center gap-2 font-semibold text-navy-900 hover:text-gold-600 transition"
            >
              Ficou alguma dúvida? Fale conosco →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
