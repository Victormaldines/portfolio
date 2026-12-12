import { Link } from 'react-router-dom';
import { FaLinkedinIn } from 'react-icons/fa';

import { AboutMeContainer, AboutMeSection, Button } from './styled';

export const AboutMe = () => {
  return (
    <AboutMeContainer className="grid-template">
      <AboutMeSection className="about-me-description">
        <h1>Sobre mim</h1>
        <span className="description">
          <p>
  Olá! Meu nome é <strong>Victor Maldinês</strong> e sou desenvolvedor com foco em{' '}
  <strong>Back-end Java</strong>.
</p>

<p>
  Minha trajetória em tecnologia ganhou força logo após o ensino médio,
  quando me formei em <strong>Análise e Desenvolvimento de Sistemas</strong>.
  Hoje, sigo aprofundando minha base teórica e de engenharia cursando o bacharelado em {' '}
  <strong>Ciência da Computação</strong>.
</p>

<p>
  Atualmente, concentro meus estudos e projetos no ecossistema <strong>Java e Spring</strong>,
  desenvolvendo APIs REST com <strong>Spring Boot, Spring Security, JPA/Hibernate</strong>,
  versionamento de bancos relacionais com <strong>SQL e Flyway</strong>, conteinerização com
  <strong>Docker</strong> e deploy em nuvem. Também tenho vivência prática em front-end
  (<strong>Angular e TypeScript</strong>) e no uso de ferramentas de {' '}
  <strong>Inteligência Artificial</strong> para acelerar entregas mantendo qualidade de código
  e foco nas regras de negócio.
</p>

<p>
  Além do código, valorizo muito a colaboração: já atuei na liderança técnica de projetos
  multidisciplinares integrando Web, Mobile e Banco de Dados, e trago anos de experiência
  profissional lidando diretamente com clientes, processos e trabalho em equipe, além de
  inglês avançado para atuar com documentações e ambientes globais.
</p>

<p>
  Criei este portfólio para reunir meus projetos práticos e compartilhar minha evolução técnica.
  Fique à vontade para explorar a aba de projetos e entrar em contato!
</p>
        </span>
      </AboutMeSection>
      <AboutMeSection className="about-me-social-links">
        <Link to="https://www.linkedin.com/in/victormaldines">
          <Button>
            <span>
              <FaLinkedinIn size={24} />
            </span>
            <span className="text">Mais sobre mim</span>
          </Button>
        </Link>
      </AboutMeSection>
    </AboutMeContainer>
  );
};
