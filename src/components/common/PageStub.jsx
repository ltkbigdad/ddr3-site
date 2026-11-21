import Section from './Section';
import Seo from './Seo';

export default function PageStub({ title, description, path, children }) {
  return (
    <>
      <Seo title={title} description={description} path={path} />
      <Section tone="dark">
        <h1>{title}</h1>
        <p>{description}</p>
      </Section>
      {children}
    </>
  );
}
