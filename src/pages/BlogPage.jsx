import HomePageTemplate from "../components/templates/HomePageTemplate";
import BlogCard from "../components/molecules/BlogCard";
import { entradasOrdenadas } from "../utils/blog";

// Listado del blog: consejos y novedades de la tienda
function BlogPage() {
  return (
    <HomePageTemplate
      content={
        <div className="container my-4">
          <h1 className="h2 mb-1">Blog</h1>
          <p className="text-muted mb-4">Consejos para músicos y novedades de Sonido Vivo.</p>
          <div className="row g-4">
            {entradasOrdenadas().map((entrada) => (
              <div className="col-12 col-md-6" key={entrada.slug}>
                <BlogCard entrada={entrada} />
              </div>
            ))}
          </div>
        </div>
      }
    />
  );
}

export default BlogPage;