import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Search, Filter, MessageCircle } from "lucide-react";
import { produtos, categoriasLabel } from "@/data/produtos";

export default function CatalogPage() {
  const [location] = useLocation();
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("all");

  // Parse category from URL query string manually
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const cat = params.get("categoria");
    if (cat && categoriasLabel[cat]) {
      setActiveCategory(cat);
    }
  }, [location]);

  const handleCategoryClick = (cat: string) => {
    setActiveCategory(cat);
    // Update URL without reload
    const url = new URL(window.location.href);
    if (cat === "all") {
      url.searchParams.delete("categoria");
    } else {
      url.searchParams.set("categoria", cat);
    }
    window.history.pushState({}, "", url);
  };

  const filteredProdutos = produtos.filter((p) => {
    const matchesCategory = activeCategory === "all" || p.categoria === activeCategory;
    const matchesSearch = p.nome.toLowerCase().includes(search.toLowerCase()) || 
                          p.codigo.toLowerCase().includes(search.toLowerCase()) ||
                          p.marca.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen flex flex-col pt-24 bg-background">
      <Header />

      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="flex flex-col mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-4">Catálogo de Produtos</h1>
          <p className="text-muted-foreground max-w-3xl">
            Navegue por nossa linha completa de ferramentas, equipamentos e acessórios profissionais.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar / Filters */}
          <div className="lg:w-1/4 shrink-0">
            <div className="bg-white p-6 rounded-xl border border-border shadow-sm sticky top-28">
              <div className="mb-6 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input 
                  placeholder="Buscar modelo ou marca..." 
                  className="pl-9"
                  value={search}
                  onChange={(e) => setSearch(e.e.target.value)}
                />
              </div>

              <div>
                <h3 className="font-semibold text-foreground flex items-center gap-2 mb-4">
                  <Filter className="w-4 h-4" /> Categorias
                </h3>
                <div className="space-y-1">
                  <button
                    onClick={() => handleCategoryClick("all")}
                    className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors ${
                      activeCategory === "all" ? "bg-primary text-white font-medium" : "hover:bg-gray-100 text-gray-600"
                    }`}
                  >
                    Todos os Produtos
                  </button>
                  {Object.entries(categoriasLabel).map(([key, label]) => (
                    <button
                      key={key}
                      onClick={() => handleCategoryClick(key)}
                      className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors ${
                        activeCategory === key ? "bg-primary text-white font-medium" : "hover:bg-gray-100 text-gray-600"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Product Grid */}
          <div className="lg:w-3/4">
            {filteredProdutos.length === 0 ? (
              <div className="bg-white p-12 text-center rounded-xl border border-border">
                <p className="text-muted-foreground text-lg">Nenhum produto encontrado para a sua busca.</p>
                <Button 
                  variant="outline" 
                  className="mt-4"
                  onClick={() => { setSearch(""); setActiveCategory("all"); }}
                >
                  Limpar filtros
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProdutos.map((produto) => (
                  <Card key={produto.id} className="overflow-hidden hover:shadow-md transition-shadow bg-white flex flex-col">
                    <div className="aspect-video bg-gray-50 flex items-center justify-center p-6 border-b border-border">
                      <div className="text-4xl font-black text-gray-200 uppercase rotate-[-10deg]">
                        {produto.marca}
                      </div>
                    </div>
                    <CardContent className="p-5 flex-grow flex flex-col">
                      <div className="text-xs font-bold text-primary mb-1 uppercase tracking-wider">
                        {produto.marca}
                      </div>
                      <h3 className="font-bold text-foreground text-lg leading-tight mb-2">
                        {produto.nome}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                        {produto.descricao}
                      </p>
                      
                      <div className="mt-auto space-y-3">
                        <Link href={`/produto/${produto.id}`}>
                          <Button variant="outline" className="w-full">
                            Ver Detalhes
                          </Button>
                        </Link>
                        <a 
                          href={`https://wa.me/5551991353737?text=${encodeURIComponent(`Olá, gostaria de solicitar cotação do produto: ${produto.nome}`)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block"
                        >
                          <Button className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white">
                            <MessageCircle className="w-4 h-4 mr-2" />
                            Solicitar Cotação
                          </Button>
                        </a>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
