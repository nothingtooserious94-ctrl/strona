export function Library({ materials }) {
  return (
    <section>
      <div className="wrap">
        <h1>Zobacz, jak uczymy się w praktyce</h1>
        {["pdf", "video"].map((type) => {
          const list = materials.filter((m) => m.type === type);
          return list.length ? (
            <div key={type}>
              <h2>
                {type === "pdf"
                  ? "Materiały do pobrania"
                  : "Krótkie filmy edukacyjne"}
              </h2>
              <div className="skills">
                {list.map((m) => (
                  <article key={m.id} id={"material-" + m.id}>
                    {m.thumb && (
                      <img
                        src={m.thumb}
                        alt=""
                        width="480"
                        height="270"
                        loading="lazy"
                      />
                    )}
                    <p className="tag">
                      {m.category} · {m.level}
                    </p>
                    <h3>{m.title}</h3>
                    {type === "pdf" ? (
                      <>
                        <details>
                          <summary>Podgląd PDF</summary>
                          <iframe
                            loading="lazy"
                            className="w-full h-96"
                            src={m.url}
                            title={m.title}
                          />
                        </details>
                        <a
                          download
                          className="link"
                          data-event="pdf_download"
                          href={m.url}
                        >
                          Pobierz PDF
                        </a>
                      </>
                    ) : m.youtube ? (
                      <iframe
                        loading="lazy"
                        title={m.title}
                        className="aspect-video w-full"
                        src={"https://www.youtube.com/embed/" + m.youtube}
                        allowFullScreen
                      />
                    ) : (
                      <a
                        data-event="social_click"
                        className="link"
                        href={m.url}
                      >
                        Obejrzyj na {m.platform} ↗
                      </a>
                    )}
                  </article>
                ))}
              </div>
            </div>
          ) : null;
        })}
      </div>
    </section>
  );
}
export function Reviews({ items }) {
  return items.length ? (
    <section>
      <div className="wrap">
        <h2>Opinie kursantów</h2>
        {items.map((r) => (
          <blockquote key={r.id}>
            {r.text}
            <footer>{r.signature}</footer>
          </blockquote>
        ))}
      </div>
    </section>
  ) : null;
}
import { site, labels, optional } from "./site";
export function Blog({ data, path, ask }) {
  const { post, articles, materials } = data;
  const current = articles.find((a) => a.path === path);
  return (
    <section className="wrap reading">
      {current ? (
        <article>
          <a className="link" href="/blog">
            Baza wiedzy
          </a>
          <h1>{current.title}</h1>
          <p>
            {site.name} · <time>{current.date}</time> · {current.category}
          </p>
          <p className="lead">{current.intro}</p>
          <div dangerouslySetInnerHTML={{ __html: post.html }} />
          {[...articles, ...materials]
            .filter((m) => post.related.includes(m.path || m.id))
            .map((m) => (
              <p key={m.path || m.id}>
                <a className="link" href={m.path || "/materialy"}>
                  {m.title}
                </a>
              </p>
            ))}
          <button className="cta" onClick={() => ask(labels[post.cta])}>
            {labels[post.cta]}
          </button>
        </article>
      ) : (
        <>
          <h1>Baza wiedzy</h1>
          {articles.map((a) => (
            <article key={a.path}>
              <p>
                {a.category} · {a.date}
              </p>
              <h2>
                <a href={a.path}>{a.title}</a>
              </h2>
              <p>{a.intro}</p>
            </article>
          ))}
        </>
      )}
      {optional.newsletter?.startsWith("https://") && (
        <a href={optional.newsletter}>Zapisz się do newslettera</a>
      )}
    </section>
  );
}
export function Examples({ materials = [] }) {
  const selected = materials.filter((m) => m.featured);
  if (selected.length !== 3 || new Set(selected.map((m) => m.id)).size !== 3)
    return null;
  return (
    <section className="tint">
      <div className="wrap">
        <h2>Zobacz, jak wyglądają moje materiały</h2>
        <div className="examples">
          {selected.map((m) => (
            <article key={m.id}>
              {m.thumb && (
                <img
                  src={m.thumb}
                  alt=""
                  width="480"
                  height="270"
                  loading="lazy"
                />
              )}
              <p className="tag">
                {m.category} · {m.level}
              </p>
              <h3>
                <a
                  className="link"
                  href={"/materialy#material-" + encodeURIComponent(m.id)}
                >
                  {m.title} →
                </a>
              </h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
