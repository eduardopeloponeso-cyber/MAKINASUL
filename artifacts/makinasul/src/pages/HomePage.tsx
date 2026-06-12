import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { 
  Wrench, 
  Settings, 
  Box, 
  Clock, 
  CheckCircle2, 
  ChevronLeft, 
  ChevronRight,
  ShieldCheck,
  Zap,
  MapPin,
  Truck,
  Users,
  Mail,
  Phone
} from "lucide-react";

const HERO_SLIDES = [
  {
    image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&q=80&w=2000",
    title: "Distribuidor, Revendedor e Assistência Técnica Autorizada Makita",
    subtitle: "Soluções profissionais completas em Porto Alegre e Região Metropolitana."
  },
  {
    image: "https://images.unsplash.com/photo-1581141849291-1125c7b692b5?auto=format&fit=crop&q=80&w=2000",
    title: "Ferramentas de Alto Desempenho",
    subtitle: "Para indústrias, construtoras e profissionais exigentes."
  },
  {
    image: "https://images.unsplash.com/photo-1530124566582-a618bc2615dc?auto=format&fit=crop&q=80&w=2000",
    title: "Assistência Técnica Especializada",
    subtitle: "Diagnóstico preciso, peças originais e garantia de serviço."
  },
  {
    image: "https://images.unsplash.com/photo-1542055909-0d1dc9a37c04?auto=format&fit=crop&q=80&w=2000",
    title: "Locação de Equipamentos",
    subtitle: "O equipamento certo para sua demanda específica."
  }
];

export default function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);

  return (
    <div className="min-h-screen flex flex-col pt-16">
      <Header />

      <main className="flex-grow">
        {/* HERO SECTION */}
        <section className="relative h-[600px] lg:h-[700px] overflow-hidden bg-gray-900">
          {HERO_SLIDES.map((slide, index) => (
            <div 
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ${index === currentSlide ? 'opacity-100' : 'opacity-0'}`}
            >
              <div className="absolute inset-0 bg-black/60 z-10" />
              <img 
                src={slide.image} 
                alt="Hero background" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 z-20 flex flex-col justify-center items-center text-center px-4">
                <div className="max-w-4xl mx-auto">
                  <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight tracking-tight">
                    {slide.title}
                  </h1>
                  <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-2xl mx-auto">
                    {slide.subtitle}
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <a href="https://wa.me/5551991353737" target="_blank" rel="noopener noreferrer">
                      <Button size="lg" className="bg-destructive hover:bg-destructive/90 text-white w-full sm:w-auto h-14 px-8 text-lg font-semibold">
                        Solicitar Orçamento
                      </Button>
                    </a>
                    <Link href="/catalogo">
                      <Button size="lg" variant="outline" className="bg-white/10 text-white hover:bg-white hover:text-black border-white/20 w-full sm:w-auto h-14 px-8 text-lg font-semibold">
                        Ver Catálogo
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
          
          <button 
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-2 bg-black/20 hover:bg-black/40 text-white rounded-full transition-colors"
          >
            <ChevronLeft size={32} />
          </button>
          <button 
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-2 bg-black/20 hover:bg-black/40 text-white rounded-full transition-colors"
          >
            <ChevronRight size={32} />
          </button>

          <div className="absolute bottom-8 left-0 right-0 z-30 flex justify-center gap-3">
            {HERO_SLIDES.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-all ${index === currentSlide ? 'bg-primary w-8' : 'bg-white/50'}`}
              />
            ))}
          </div>
        </section>

        {/* NÚMEROS / STATS */}
        <section className="bg-primary text-white py-12">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 text-center divide-x-0 lg:divide-x divide-white/20">
              <div className="px-4">
                <div className="text-4xl font-bold mb-2">10+</div>
                <div className="text-sm font-medium text-white/80 uppercase tracking-wider">Anos de Mercado</div>
              </div>
              <div className="px-4">
                <div className="text-4xl font-bold mb-2">100%</div>
                <div className="text-sm font-medium text-white/80 uppercase tracking-wider">Peças Originais</div>
              </div>
              <div className="px-4">
                <div className="text-4xl font-bold mb-2">5+</div>
                <div className="text-sm font-medium text-white/80 uppercase tracking-wider">Marcas Líderes</div>
              </div>
              <div className="px-4">
                <div className="text-4xl font-bold mb-2">RS</div>
                <div className="text-sm font-medium text-white/80 uppercase tracking-wider">Coberura Regional</div>
              </div>
              <div className="px-4 col-span-2 md:col-span-1 lg:col-span-1">
                <div className="text-4xl font-bold mb-2">BR</div>
                <div className="text-sm font-medium text-white/80 uppercase tracking-wider">Envio Nacional</div>
              </div>
            </div>
          </div>
        </section>

        {/* SERVIÇOS */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-foreground mb-4">Nossas Soluções</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Oferecemos um ecossistema completo para garantir a produtividade e o funcionamento contínuo do seu negócio.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { icon: <Wrench className="w-10 h-10 text-primary" />, title: "Venda de Ferramentas", desc: "Equipamentos de alta performance para uso profissional e industrial." },
                { icon: <Settings className="w-10 h-10 text-primary" />, title: "Assistência Técnica", desc: "Diagnóstico preciso, manutenção especializada e serviços em garantia." },
                { icon: <Box className="w-10 h-10 text-primary" />, title: "Peças e Acessórios", desc: "Estoque de peças originais e ampla linha de acessórios profissionais." },
                { icon: <Clock className="w-10 h-10 text-primary" />, title: "Locação", desc: "Disponibilização de equipamentos para demandas específicas e pontuais." },
              ].map((servico, i) => (
                <Card key={i} className="border-border hover:border-primary/50 transition-colors bg-white shadow-sm">
                  <CardContent className="p-8 text-center">
                    <div className="mx-auto bg-primary/10 w-20 h-20 rounded-full flex items-center justify-center mb-6">
                      {servico.icon}
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-foreground">{servico.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{servico.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* SOBRE / EMPRESA */}
        <section id="empresa" className="py-20 bg-white border-y border-border">
          <div className="container mx-auto px-4">
            <div className="flex flex-col lg:flex-row gap-16 items-center">
              <div className="lg:w-1/2">
                <img 
                  src="https://images.unsplash.com/photo-1581244277943-fe4a9c777189?auto=format&fit=crop&q=80&w=1200" 
                  alt="Equipe técnica trabalhando" 
                  className="rounded-lg shadow-lg object-cover w-full h-[500px]"
                />
              </div>
              <div className="lg:w-1/2">
                <div className="inline-block bg-primary/10 text-primary font-semibold px-4 py-1.5 rounded-full text-sm mb-6">
                  Nossa História
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                  Especialistas em produtividade e alto desempenho
                </h2>
                <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
                  <p>
                    Fundada em Porto Alegre, a Makinasul nasceu com o propósito de oferecer soluções completas para profissionais, indústrias e empresas que dependem de ferramentas e equipamentos de alto desempenho.
                  </p>
                  <p>
                    Ao longo de mais de uma década de atuação, consolidou-se como referência no segmento de ferramentas elétricas e a bateria, unindo atendimento especializado, agilidade e compromisso com a qualidade. Com uma trajetória construída sobre confiança e conhecimento técnico, a empresa expandiu sua atuação para além da assistência técnica, passando a fornecer máquinas, acessórios, abrasivos e soluções voltadas à produtividade de seus clientes.
                  </p>
                  <p>
                    Hoje, a Makinasul é representante autorizada de importantes marcas do mercado e conta com equipe técnica treinada, estoque de peças originais e estrutura preparada para atender Porto Alegre e toda a região metropolitana.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* MARCAS */}
        <section id="marcas" className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-foreground mb-4">Marcas que Trabalhamos</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Parcerias estratégicas com os maiores fabricantes do mundo.
              </p>
            </div>

            {/* Authorized Brands */}
            <div className="mb-10">
              <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground text-center mb-6">Marcas Autorizadas</p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {/* Makita — primary brand */}
                <div className="col-span-2 md:col-span-1 group cursor-pointer rounded-xl overflow-hidden shadow-sm border border-border hover:shadow-md transition-all hover:-translate-y-0.5">
                  <div className="flex flex-col items-center justify-center py-8 px-6 h-full" style={{ background: "linear-gradient(135deg, #e4003a 0%, #b0002e 100%)" }}>
                    <span className="text-white font-black text-3xl tracking-[0.2em] uppercase">MAKITA</span>
                    <span className="text-white/70 text-xs mt-1 font-medium">Distribuidor Autorizado</span>
                  </div>
                </div>
                {/* Bosch */}
                <div className="group cursor-pointer rounded-xl overflow-hidden shadow-sm border border-border hover:shadow-md transition-all hover:-translate-y-0.5">
                  <div className="flex flex-col items-center justify-center py-8 px-6 h-full" style={{ background: "linear-gradient(135deg, #005691 0%, #003d6b 100%)" }}>
                    <span className="text-white font-black text-2xl italic">Bosch</span>
                    <span className="text-white/70 text-xs mt-1 font-medium">Professional</span>
                  </div>
                </div>
                {/* Skil */}
                <div className="group cursor-pointer rounded-xl overflow-hidden shadow-sm border border-border hover:shadow-md transition-all hover:-translate-y-0.5">
                  <div className="flex flex-col items-center justify-center py-8 px-6 h-full" style={{ background: "linear-gradient(135deg, #ee2520 0%, #b51b18 100%)" }}>
                    <span className="text-white font-black text-2xl tracking-widest">SKIL</span>
                    <span className="text-white/70 text-xs mt-1 font-medium">Tools</span>
                  </div>
                </div>
                {/* Dremel */}
                <div className="group cursor-pointer rounded-xl overflow-hidden shadow-sm border border-border hover:shadow-md transition-all hover:-translate-y-0.5">
                  <div className="flex flex-col items-center justify-center py-8 px-6 h-full bg-[#1a1a1a]">
                    <span className="font-black text-2xl tracking-wide" style={{ color: "#00a651" }}>Dremel</span>
                    <span className="text-white/50 text-xs mt-1 font-medium">Rotary Tools</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Partner Brands */}
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground text-center mb-6">Marcas Parceiras</p>
              <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
                {/* DeWalt */}
                <div className="group cursor-pointer rounded-xl overflow-hidden shadow-sm border border-border hover:shadow-md transition-all hover:-translate-y-0.5">
                  <div className="flex flex-col items-center justify-center py-5 px-3 h-full" style={{ background: "linear-gradient(135deg, #febd00 0%, #d9a100 100%)" }}>
                    <span className="font-black text-sm tracking-widest text-[#1a1a1a] uppercase">DeWalt</span>
                  </div>
                </div>
                {/* Stanley */}
                <div className="group cursor-pointer rounded-xl overflow-hidden shadow-sm border border-border hover:shadow-md transition-all hover:-translate-y-0.5">
                  <div className="flex flex-col items-center justify-center py-5 px-3 h-full" style={{ background: "linear-gradient(135deg, #f7b500 0%, #d9a100 100%)" }}>
                    <span className="font-black text-sm tracking-widest text-[#1a1a1a] uppercase">Stanley</span>
                  </div>
                </div>
                {/* Black+Decker */}
                <div className="group cursor-pointer rounded-xl overflow-hidden shadow-sm border border-border hover:shadow-md transition-all hover:-translate-y-0.5">
                  <div className="flex flex-col items-center justify-center py-5 px-3 h-full" style={{ background: "linear-gradient(135deg, #e8640c 0%, #c0520a 100%)" }}>
                    <span className="font-black text-[11px] tracking-wide text-white uppercase leading-tight text-center">Black+<br/>Decker</span>
                  </div>
                </div>
                {/* Tyrolit */}
                <div className="group cursor-pointer rounded-xl overflow-hidden shadow-sm border border-border hover:shadow-md transition-all hover:-translate-y-0.5">
                  <div className="flex flex-col items-center justify-center py-5 px-3 h-full" style={{ background: "linear-gradient(135deg, #cc0000 0%, #990000 100%)" }}>
                    <span className="font-black text-sm tracking-wider text-white uppercase">Tyrolit</span>
                  </div>
                </div>
                {/* Bracol */}
                <div className="group cursor-pointer rounded-xl overflow-hidden shadow-sm border border-border hover:shadow-md transition-all hover:-translate-y-0.5">
                  <div className="flex flex-col items-center justify-center py-5 px-3 h-full" style={{ background: "linear-gradient(135deg, #004b87 0%, #003666 100%)" }}>
                    <span className="font-black text-sm tracking-wider text-white uppercase">Bracol</span>
                  </div>
                </div>
                {/* Industrial / Kadesh */}
                <div className="group cursor-pointer rounded-xl overflow-hidden shadow-sm border border-border hover:shadow-md transition-all hover:-translate-y-0.5">
                  <div className="flex flex-col items-center justify-center py-5 px-3 h-full bg-gray-800">
                    <span className="font-black text-[11px] tracking-wide text-white uppercase leading-tight text-center">Industrial<br/>Kadesh</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ASSISTÊNCIA TÉCNICA & POR QUE MAKINASUL */}
        <section id="assistencia" className="py-20 bg-gray-900 text-white">
          <div className="container mx-auto px-4">
            <div className="flex flex-col lg:flex-row gap-16">
              <div className="lg:w-1/3">
                <h2 className="text-3xl font-bold mb-6">Assistência Técnica Autorizada</h2>
                <p className="text-gray-400 mb-8 leading-relaxed">
                  Estrutura completa e profissionais treinados na fábrica para garantir que sua ferramenta retorne com o desempenho original de fábrica.
                </p>
                <div className="grid gap-6">
                  {[
                    "Diagnóstico Especializado", "Peças Originais", "Garantia dos Serviços",
                    "Equipe Técnica Treinada", "Atendimento Empresarial", "Orçamento Transparente"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <CheckCircle2 className="text-primary w-6 h-6 shrink-0" />
                      <span className="font-medium text-gray-200">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  { title: "Equipe Certificada", icon: <Users className="w-8 h-8 text-white" />, desc: "Técnicos treinados diretamente pelos fabricantes." },
                  { title: "Peças Originais", icon: <Settings className="w-8 h-8 text-white" />, desc: "Garantia de durabilidade e segurança no reparo." },
                  { title: "Garantia de Serviço", icon: <ShieldCheck className="w-8 h-8 text-white" />, desc: "Tranquilidade total após a manutenção." },
                  { title: "Estoque Próprio", icon: <Box className="w-8 h-8 text-white" />, desc: "Agilidade no atendimento e reposição." },
                  { title: "Entrega Rápida", icon: <Truck className="w-8 h-8 text-white" />, desc: "Logística eficiente para sua empresa não parar." },
                  { title: "Atendimento Local", icon: <MapPin className="w-8 h-8 text-white" />, desc: "Forte atuação em Porto Alegre e região." },
                ].map((item, i) => (
                  <div key={i} className="bg-white/5 border border-white/10 p-6 rounded-lg hover:bg-white/10 transition-colors">
                    <div className="bg-primary/80 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
                      {item.icon}
                    </div>
                    <h4 className="text-lg font-bold mb-2">{item.title}</h4>
                    <p className="text-gray-400 text-sm">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* LOCAÇÃO */}
        <section id="locacao" className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-foreground mb-4">Locação de Equipamentos</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Reduza custos e tenha sempre a ferramenta ideal para cada etapa da sua obra ou manutenção.
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { title: "Marteletes", img: "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&q=80&w=600" },
                { title: "Furadeiras", img: "https://images.unsplash.com/photo-1572981779307-38b8cabb2407?auto=format&fit=crop&q=80&w=600" },
                { title: "Esmerilhadeiras", img: "https://images.unsplash.com/photo-1542055909-0d1dc9a37c04?auto=format&fit=crop&q=80&w=600" },
                { title: "Equipamentos Profissionais", img: "https://images.unsplash.com/photo-1581141849291-1125c7b692b5?auto=format&fit=crop&q=80&w=600" }
              ].map((item, i) => (
                <div key={i} className="group relative overflow-hidden rounded-xl h-64 cursor-pointer">
                  <img src={item.img} alt={item.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-6">
                    <h3 className="text-white font-bold text-xl">{item.title}</h3>
                  </div>
                </div>
              ))}
            </div>
            <div className="text-center mt-10">
              <a href="https://wa.me/5551991353737" target="_blank" rel="noopener noreferrer">
                <Button variant="outline" size="lg" className="border-primary text-primary hover:bg-primary hover:text-white">
                  Consultar Disponibilidade
                </Button>
              </a>
            </div>
          </div>
        </section>

        {/* CTA BANNER */}
        <section className="bg-destructive py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">
              Precisando de ferramentas ou assistência técnica?
            </h2>
            <a href="https://wa.me/5551991353737" target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="bg-white text-destructive hover:bg-gray-100 h-14 px-10 text-lg font-bold shadow-lg">
                Solicite um orçamento agora mesmo
              </Button>
            </a>
          </div>
        </section>

        {/* CONTATO FORM */}
        <section id="contato" className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="flex flex-col lg:flex-row gap-16 max-w-5xl mx-auto">
              <div className="lg:w-1/2">
                <h2 className="text-3xl font-bold text-foreground mb-6">Fale Conosco</h2>
                <p className="text-muted-foreground mb-8">
                  Nossa equipe de especialistas está pronta para ajudar você a encontrar a melhor solução para o seu negócio.
                </p>
                
                <div className="space-y-6">
                  <div className="flex items-start">
                    <Phone className="w-6 h-6 text-primary mr-4 mt-1" />
                    <div>
                      <h4 className="font-semibold text-foreground">Telefones</h4>
                      <p className="text-muted-foreground">(51) 99135-3737</p>
                      <p className="text-muted-foreground">(51) 98343-3435</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Mail className="w-6 h-6 text-primary mr-4 mt-1" />
                    <div>
                      <h4 className="font-semibold text-foreground">E-mail</h4>
                      <p className="text-muted-foreground">contato@makinasul.com.br</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <MapPin className="w-6 h-6 text-primary mr-4 mt-1" />
                    <div>
                      <h4 className="font-semibold text-foreground">Endereço</h4>
                      <p className="text-muted-foreground">Av. Sertório, 5601 - Jardim Lindóia<br />Porto Alegre - RS, 91060-591</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="lg:w-1/2">
                <Card className="border-border shadow-md">
                  <CardContent className="p-8">
                    <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                      <div className="space-y-2">
                        <Label htmlFor="nome">Nome / Empresa</Label>
                        <Input id="nome" placeholder="Seu nome" />
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="email">E-mail</Label>
                          <Input id="email" type="email" placeholder="seu@email.com" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="telefone">Telefone / WhatsApp</Label>
                          <Input id="telefone" placeholder="(51) 00000-0000" />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="mensagem">Mensagem</Label>
                        <Textarea id="mensagem" placeholder="Como podemos ajudar?" className="min-h-[120px]" />
                      </div>
                      <Button className="w-full bg-primary hover:bg-primary/90 text-white font-semibold">
                        Enviar Mensagem
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
