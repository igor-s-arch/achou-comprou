# Volta Aí

Sistema de fidelização e relacionamento para empresas.

## Aplicação
- Frontend estático e responsivo, com suporte a instalação como PWA.
- Supabase para autenticação e dados.
- Banco multiempresa com tabelas isoladas pelo prefixo `voltaai_`.
- QR Code para adesão de clientes e identificação do cartão.
- Registro de visitas/carimbadas, metas de fidelidade e recompensas.
- Lembretes de retorno configuráveis.

## Publicação
Projeto preparado para Cloudflare Pages.
- Repositório: `igor-s-arch/achou-comprou`
- Branch de publicação: `voltaai-rebuild`
- Build command: vazio (site estático)
- Build output directory: `.`

O endereço público pretendido é `https://voltaai.pages.dev`. A criação do projeto no painel Cloudflare ainda precisa ser concluída e verificada.

## Importante
Este produto usa tabelas próprias `voltaai_*`. Não alterar tabelas, arquivos ou configurações do Giro Play.
