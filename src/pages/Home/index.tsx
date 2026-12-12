import { HomeSection, HomeContainer } from './styled';
import { CodeSvg } from '../../../public/static/images/global/codeSvg';

export const Home = () => {
  return (
    <HomeContainer className="grid-template">
      <HomeSection className="home-presentation">
        <h1>
          Olá, eu sou o<br /> <em>Victor</em>!
        </h1>
      </HomeSection>
      <HomeSection className="home-image">
        <CodeSvg />
      </HomeSection>
      <HomeSection className="home-description">
        <span className="emphasis">
          Desenvolvedor Back-end Java focado em soluções sólidas e escaláveis.
        </span>
        <span className="description">
          Bem-vindo ao meu portfólio! Aqui você conhece um pouco da minha trajetória e explora os
          projetos que venho desenvolvendo e colocando em produção com <strong>Java, Spring Boot,
          APIs REST, SQL e Docker</strong>. Este espaço está em evolução constante, acompanhando
          novos desafios, aprendizados e melhorias contínuas.
        </span>
      </HomeSection>
    </HomeContainer>
  );
};
