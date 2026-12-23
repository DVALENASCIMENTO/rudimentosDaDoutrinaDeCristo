/* =========================================================
   MINISTÉRIO ATALAIA
   RUDIMENTOS DA DOUTRINA DE CRISTO
   script.js
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* -----------------------------------------------------
       1. SELETORES
    ----------------------------------------------------- */

    const modulos = document.querySelectorAll(
        "details.modulo, details.module, .modulos > details"
    );

    const todosDetalhes = document.querySelectorAll("details");

    /* -----------------------------------------------------
       2. ANIMAÇÃO DOS ACORDEÕES
    ----------------------------------------------------- */

    function animarAbertura(elemento) {
        elemento.style.animation = "none";

        requestAnimationFrame(() => {
            elemento.style.animation = "aparecer 0.3s ease";
        });
    }

    /* -----------------------------------------------------
       3. CONTROLE DOS MÓDULOS
       Apenas um módulo principal aberto por vez.
    ----------------------------------------------------- */

    modulos.forEach((modulo) => {

        modulo.addEventListener("toggle", () => {

            if (!modulo.open) return;

            modulos.forEach((outroModulo) => {

                if (outroModulo !== modulo && outroModulo.open) {
                    outroModulo.open = false;
                }

            });

            const conteudo = modulo.querySelector(
                ".modulo-conteudo, .module-content"
            );

            if (conteudo) {
                animarAbertura(conteudo);
            }

            modulo.classList.add("modulo-ativo");

        });

    });

    /* -----------------------------------------------------
       4. CONTROLE DOS SUBTÓPICOS
       Os subtópicos podem permanecer abertos
       independentemente uns dos outros.
    ----------------------------------------------------- */

    todosDetalhes.forEach((detalhe) => {

        if (modulos.length && Array.from(modulos).includes(detalhe)) {
            return;
        }

        detalhe.addEventListener("toggle", () => {

            if (!detalhe.open) return;

            const conteudo = detalhe.querySelector(
                ".subtopico-conteudo, .topico-conteudo, .aula-conteudo"
            );

            if (conteudo) {
                animarAbertura(conteudo);
            }

            detalhe.classList.add("subtopico-ativo");

        });

    });

    /* -----------------------------------------------------
       5. IDENTIFICAÇÃO VISUAL DO MÓDULO ATIVO
    ----------------------------------------------------- */

    function atualizarModuloAtivo() {

        modulos.forEach((modulo) => {

            modulo.classList.toggle(
                "modulo-ativo",
                modulo.open
            );

        });

    }

    modulos.forEach((modulo) => {

        modulo.addEventListener("toggle", atualizarModuloAtivo);

    });

    /* -----------------------------------------------------
       6. ROLAGEM SUAVE PARA O MÓDULO
    ----------------------------------------------------- */

    modulos.forEach((modulo) => {

        const resumo = modulo.querySelector(":scope > summary");

        if (!resumo) return;

        resumo.addEventListener("click", () => {

            const estavaFechado = !modulo.open;

            if (!estavaFechado) return;

            setTimeout(() => {

                modulo.scrollIntoView({
                    behavior: "smooth",
                    block: "nearest"
                });

            }, 120);

        });

    });

    /* -----------------------------------------------------
       7. ACESSIBILIDADE
    ----------------------------------------------------- */

    todosDetalhes.forEach((detalhe) => {

        const resumo = detalhe.querySelector(":scope > summary");

        if (!resumo) return;

        resumo.setAttribute("role", "button");
        resumo.setAttribute(
            "aria-expanded",
            detalhe.open ? "true" : "false"
        );

        detalhe.addEventListener("toggle", () => {

            resumo.setAttribute(
                "aria-expanded",
                detalhe.open ? "true" : "false"
            );

        });

    });

    /* -----------------------------------------------------
       8. EFEITO NOS LINKS DE RECURSOS
    ----------------------------------------------------- */

    const linksRecursos = document.querySelectorAll(
        ".recursos a, .recursos-modulo a, .module-resources a"
    );

    linksRecursos.forEach((link) => {

        link.addEventListener("mouseenter", () => {
            link.classList.add("recurso-hover");
        });

        link.addEventListener("mouseleave", () => {
            link.classList.remove("recurso-hover");
        });

    });

    /* -----------------------------------------------------
       9. FECHAMENTO DOS SUBTÓPICOS AO FECHAR O MÓDULO
    ----------------------------------------------------- */

    modulos.forEach((modulo) => {

        modulo.addEventListener("toggle", () => {

            if (modulo.open) return;

            const subtópicos = modulo.querySelectorAll(
                "details.subtopico, details.topico, details.aula"
            );

            subtópicos.forEach((subtopico) => {
                subtopico.open = false;
            });

        });

    });

    /* -----------------------------------------------------
       10. BOTÃO VOLTAR AO TOPO
       Funciona caso exista um elemento com
       id="voltar-topo" no HTML.
    ----------------------------------------------------- */

    const botaoTopo = document.getElementById("voltar-topo");

    if (botaoTopo) {

        botaoTopo.addEventListener("click", () => {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }

    /* -----------------------------------------------------
       11. ANO AUTOMÁTICO NO RODAPÉ
       Funciona caso exista um elemento com
       id="ano-atual" no HTML.
    ----------------------------------------------------- */

    const anoAtual = document.getElementById("ano-atual");

    if (anoAtual) {
        anoAtual.textContent = new Date().getFullYear();
    }

    /* -----------------------------------------------------
       12. INICIALIZAÇÃO
    ----------------------------------------------------- */

    atualizarModuloAtivo();

    console.log(
        "Ministério Atalaia — Rudimentos da Doutrina de Cristo carregado."
    );

});