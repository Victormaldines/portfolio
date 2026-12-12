import { ProjectsContainer, Project } from './styled';

export const Projects = () => {
  return (
    <ProjectsContainer>
      <h1>Projetos</h1>
      <div className="projects">
        <Project>
          <a
            href="https://kinoxapi.onrender.com/swagger-ui.html"
            target="_blank"
            className="project-preview"
          >
            <h2 className="project-name emphasis">Kinox API</h2>
            <img alt="preview" src="/static/images/projects/kinox-api.png" />
          </a>
          <span className="project-description">
            <span className="description">
                API REST desenvolvida para o ecossistema de gestão de cinema Kinox, integrando aplicações
                Web, Mobile e banco PostgreSQL. Gerencia clientes, administradores, filmes, salas e sessões
                com autenticação JWT, criptografia BCrypt, arquitetura em camadas, versionamento com Flyway
                e Docker. Hospedada no Render (a primeira requisição pode levar alguns segundos para iniciar).
            </span>
            <span className="technologies">
              <span className="technology">Java</span>
              <span className="technology">Spring Boot</span>
              <span className="technology">API REST</span>
              <span className="technology">Spring Web Security</span>
              <span className="technology">JWT</span>
              <span className="technology">BCrypt</span>
              <span className="technology">PostgreSQL</span>
              <span className="technology">Flyway</span>
              <span className="technology">Docker</span>
              <span className="technology">Maven</span>
            </span>
            <span className="repository">
              <a
                href="https://github.com/Victormaldines/kinoxApi"
                target="_blank"
              >
                Ir para o repositório
              </a>
            </span>
          </span>
        </Project>
        <Project>
          <a
            href="https://kinoxwebadministrativo.onrender.com/"
            target="_blank"
            className="project-preview"
          >
            <h2 className="project-name emphasis">Kinox Web Administrativo</h2>
            <img alt="preview" src="/static/images/projects/kinox-admin.png" />
          </a>
          <span className="project-description">
            <span className="description">
                Painel administrativo Web desenvolvido em Angular para gerenciar filmes, salas, sessões e
                usuários consumindo diretamente a Kinox API. Construído com foco em usabilidade (heurísticas
                de Nielsen) e consistência visual com o app Mobile, aliando IA no fluxo de desenvolvimento
                com revisão técnica rigorosa. Hospedado no Render (o primeiro acesso pode levar alguns segundos).
            </span>
            <span className="technologies">
              <span className="technology">Angular</span>
              <span className="technology">TypeScript</span>
              <span className="technology">API REST</span>
              <span className="technology">AI Antigravity</span>
            </span>
            <span className="repository">
              <a
                href="https://github.com/Victormaldines/kinoxWebAdministrativo"
                target="_blank"
              >
                Ir para o repositório
              </a>
            </span>
          </span>
        </Project>
        <Project>
          <a
            href="https://la-pizza-forget.vercel.app/"
            target="_blank"
            className="project-preview"
          >
            <h2 className="project-name emphasis">laPizza</h2>
            <img alt="preview" src="/static/images/projects/kekwspizza.jpg" />
          </a>
          <span className="project-description">
            <span className="description">
              Projeto de estudo para gerenciar uma pizzaria. Sistema é capaz de
              gerenciar usuários (clientes e administradores), pedidos e
              produtos em um sistema CRUD. O projeto hospedado precisou ter
              algumas tecnologias alteradas a fim de obter uma hospedagem com o
              menor custo possível, todas tecnologias originais estão
              disponíveis no repositório disponibilizado logo abaixo.
            </span>
            <span className="technologies">
              <span className="technology">React</span>
              <span className="technology">NodeJS</span>
              <span className="technology">Mariadb</span>
            </span>
            <span className="repository">
              <a
                href="https://github.com/Victormaldines/laPizza"
                target="_blank"
              >
                Ir para o repositório
              </a>
            </span>
          </span>
        </Project>
        <Project>
          <span className="project-preview">
            <h2 className="project-name emphasis">Em breve</h2>
            <img alt="preview" src="/static/images/projects/coming+soon.jpg" />
          </span>
          <span className="project-description description">...</span>
        </Project>
      </div>
    </ProjectsContainer>
  );
};
