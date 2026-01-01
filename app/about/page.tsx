// app/about/page.tsx
export default async function AboutPage() {
  try {
   const username = process.env.WP_USERNAME;
const appPassword = process.env.WP_PASSWORD;
    const auth =
      "Basic " + Buffer.from(`${username}:${appPassword}`).toString("base64");

    // Fetch About page by slug
    const res = await fetch(
      "https://www.demosrmt.com/wp-json/wp/v2/pages?slug=about-us",
      {
        headers: {
          Authorization: auth,
        },
        cache: "no-store",
      }
    );

    const data = await res.json();
    console.log("Data",data);
    const page = data[0];

    if (!page) {
      return (
        <main className="p-8">
          <h1>Page not found</h1>
          <pre>{JSON.stringify(data, null, 2)}</pre>
        </main>
      );
    }

    return (
      <main >
        {/* Title */}
        <h1 dangerouslySetInnerHTML={{ __html: page.title.rendered }} />

        {/* Content */}
        <div  dangerouslySetInnerHTML={{ __html: page.content.rendered }} />

      
        {page.acf && (
          <section className="my-6">
            <h2>{page.acf.first_section_heading}</h2>
            <p>{page.acf.first_section_content}</p>
          </section>
        )}
      </main>
    );
  } catch (err) {
    console.error("Error fetching About page:", err);
    return (
      <main className="p-8">
        <h1>Error loading page</h1>
        <p>{err instanceof Error ? err.message : String(err)}</p>
      </main>
    );
  }
}
