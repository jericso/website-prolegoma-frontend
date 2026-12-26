const ProjectCard = ({
  title,
  image,
  imageAlt,
  tech,
  url,
  target,
  frontendUrl,
  backendUrl,
  children,
}) => (
  <article className="home-card">
    <img src={image} alt={imageAlt} width="640" height="360" />
    <h3>{title}</h3>
    <p>{children}</p>
    <p className="home-tech">{tech}</p>
    <div className="home-actions home-card-actions">
      <a
        className="home-button home-button-outline"
        href={url}
        target={target}
        aria-label={`Live demo of ${title}`}
      >
        Live demo
      </a>
      {frontendUrl && (
        <a
          href={frontendUrl}
          target={`${target}-frontend`}
          aria-label={`Frontend code for ${title}`}
        >
          Frontend code
        </a>
      )}
      {backendUrl && (
        <a
          href={backendUrl}
          target={`${target}-backend`}
          aria-label={`Backend code for ${title}`}
        >
          Backend code
        </a>
      )}
    </div>
  </article>
);

export default ProjectCard;
