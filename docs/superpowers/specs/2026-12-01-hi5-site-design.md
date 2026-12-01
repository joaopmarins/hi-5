# Hi 5 English School — site proposta (design curto)

## Intenção
Proposta do João para a Hi 5 English School (Sumaré-SP): refazer o site atual (Wix, 2018/2020) com visual moderno, sem Wix, para apresentar o trabalho à escola. É um esqueleto de demonstração, não o produto final.

## Objetivos
- Aparência profissional e moderna, abre bem no celular, link fácil de mostrar.
- Manter a identidade: vermelho `#b82838` e azul-marinho `#383868` (tirados do logo), logo e textos atuais da escola.
- Cards de curso animados, como no CCAA: um card aberto e largo (título, texto, botões), os demais estreitos com foto e etiqueta de idade; clicar troca o aberto.

## Não-objetivos
Back-end, CMS, login, agendamento, loja, blog, múltiplas páginas.

## Anti-objetivos
Visual genérico de template; animação que atrapalha leitura; texto desatualizado ("Matrículas 2020", "©2018") no ar.

## Abordagens consideradas
- **A. Página única estática (HTML/CSS/JS puro)** — escolhida pelo João. Simples, hospedagem grátis.
- B. Astro com várias páginas — mais profissional, mais trabalho; fica para depois da aprovação da escola.
- C. Next.js + CMS — exagero para uma proposta.

## Decisões
- Uma página: Hero, cursos (cards animados), certificação TOEIC/TOEFL, sobre/estrutura, missão/visão/valores, contato/endereço (Rua Antônio Francisco Filho, 17, Matão, Sumaré). Sem WhatsApp por enquanto (número não confirmado, fica para depois) e sem formulário com back-end; contato por telefone e e-mail do site atual.
- Cards: Kids (5-9), Teens, Adults, Business, Certificação. Etiqueta de idade em cada um. No celular, viram pilha vertical que abre e fecha.
- Animações: entrada do hero, revelar ao rolar, hover sutil em botões, respeitando `prefers-reduced-motion`.
- Fotos: o João escolheu fotos de banco gratuito (Unsplash) para a demonstração; onde as fotos atuais da escola já servem (crianças, adolescentes, reunião de negócios, fachada com o logo), uso as atuais. Selos TOEIC/TOEFL e logo originais.
- Skills de design usadas na construção: impeccable, design-taste-frontend, frontend-design, claude-design, design-motion-principles, anti-ui-slop.
- Conteúdo: textos atuais, atualizados (sem anos antigos); telefones e e-mail do site atual.

## Decisões do grill-me (2026-12-01)
- Objetivo: passar credibilidade e levar a pessoa a entrar em contato (não vender direto). Botão principal "Fale conosco" é placeholder sem ação real até o João definir o canal.
- Vai ser visto por link no celular e ao vivo no notebook: desktop e mobile precisam estar perfeitos.
- Entrega: só arquivos locais por enquanto (sem hospedagem).
- Visual: mistura de vibrante/jovem com editorial/sofisticado. Fundo neutro, cards coloridos (vermelho/azul-marinho) chamando atenção.
- Textos: exatamente os atuais, só tirando "2020" e "©2018". Nada de números ou promessas inventadas.
- Extras: mapa do endereço, faixa com selos (TOEIC, TOEFL, Pearson; números só se houver dado real), ícones de Facebook/Instagram no rodapé (URLs a confirmar; ficam sem link até lá).
- Sem depoimentos, sem WhatsApp.

## Fica para quem construir
Tipografia e layout exatos, nomes de classes, escolha das fotos Unsplash, textos de botões.

## Adendo 2026-12-01: WhatsApp (sem Calendly)
Decidido com o João (o Calendly foi considerado e **cancelado**: o agendamento será pelo WhatsApp):
- "Fale conosco" e "Agendar aula" abrem o **WhatsApp** (`https://wa.me/55<dígitos>?text=<mensagem>`) em nova aba, cada um com sua mensagem pronta (dúvidas / agendar uma aula).
- Número **ainda não definido**: vive em um único lugar, `site/config.js` (`window.HI5 = { whatsapp: "" }`). Vazio = botões inertes, com `aria-disabled` e `title="Em breve"`.
- "Saiba mais" nos cards (inerte) é substituído por "Agendar aula". O contato ganha "Agendar aula" ao lado de "Fale conosco". Sem promessa de "aula experimental" (o site atual não a menciona).
