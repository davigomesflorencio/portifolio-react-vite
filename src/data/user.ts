const INFO = {
  main: {
    title: "Davi Gomes Florencio",
    name: "Davi Gomes Florencio",
    email: "davigomesflorencio@gmail.com",
    cv: "/cv-davigomesflorencio.pdf",
  },

  socials: {
    github: "https://github.com/davigomesflorencio",
    linkedin: "https://www.linkedin.com/in/davi-g-883b7a12a/",
    instagram: "https://instagram.com/davi.kts",
    stackoverflow: "https://stackoverflow.com/users/17913173/davi-gomes",
  },

  homepage: {
    title:
      "Mobile Developer : Android | IOS | Kotlin | Flutter | Kotlin Multiplatform | Java ",
    description:
      "Desenvolvedor com experiência comprovada em projetos de alto impacto — desde aplicações móveis com patente universitária até sistemas para a SSPDS do Ceará e pesquisa em IA pela Samsung.\n\nEspecializado em desenvolvimento mobile nativo para Android e wearables (Kotlin, Jetpack Compose, Flutter/Dart), com atuação em arquiteturas robustas como MVVM, injeção de dependências, pirâmide de testes completa e pipelines de CI/CD automatizados.\n\nNo back-end, experiência com microsserviços de alta complexidade em Java Spring Boot e WebFlux, orquestração com Docker e Kubernetes, mensageria com Apache Kafka e APIs REST para plataformas.\nAtuação também em health tech com integração ao Samsung Health SDK, processamento de sinais fisiológicos com NeuroKit e monitoramento com Firebase — contribuindo ativamente no projeto Samsung AI4Wellness, com app estável em uso contínuo pelo Insight Data Science Lab.\n\nPerfil orientado a qualidade, com entregas que incluem 80%+ de cobertura de testes, publicação de artigos científicos, patente universitária (UFC) e sistemas em produção real.",
    descriptionEn:
      "Developer with proven experience in high-impact projects — from mobile applications with a university patent to systems for the SSPDS of Ceará and AI research at Samsung.\n\nSpecialized in native mobile development for Android and wearables (Kotlin, Jetpack Compose, Flutter/Dart), with expertise in robust architectures such as MVVM, dependency injection, complete testing pyramid, and automated CI/CD pipelines.\n\nOn the back-end, experience with highly complex microservices in Java Spring Boot and WebFlux, orchestration with Docker and Kubernetes, messaging with Apache Kafka, and REST APIs for platforms.\nAlso active in health tech with Samsung Health SDK integration, physiological signal processing with NeuroKit, and Firebase monitoring — actively contributing to the Samsung AI4Wellness project, with a stable app in continuous use by the Insight Data Science Lab.\n\nQuality-driven profile, with deliverables including 80%+ test coverage, published scientific articles, a university patent (UFC), and systems in real production.",
  },

  about: {
    title:
      "Mobile Developer : Android | IOS | Kotlin | Flutter | Kotlin Multiplatform | Java ",
    description:
      "Desenvolvedor Pleno com foco em Android e tecnologias móveis, especializado em Kotlin, Java e Flutter. Tenho experiência sólida no desenvolvimento de aplicações nativas para Android e wearables, utilizando Jetpack Compose, MVVM, Retrofit e Samsung Health SDK, além de implementar práticas de CI/CD, monitoramento e análise de dados para garantir alta qualidade e performance.\n\n Complemento minha atuação no mobile com desenvolvimento Back-End em Spring Boot (Java) e Python (FastAPI/Flask), criando APIs RESTful escaláveis e microsserviços com Docker e Kubernetes. Possuo conhecimentos em análise de dados com Python, processamento de sinais fisiológicos com NeuroKit e aplicação de Teoria dos Grafos em soluções de conectividade e otimização.",
  },

  projects: [
    {
      title: "print-gnix",
      description:
        "App para macOS em SwiftUI que cria screenshots bonitos: mockup de MacBook ou moldura simples, fundo em gradiente, bordas arredondadas e sombra. Exporta PNG 3840×2400.",
      logo: "/mobile/swift.webp",
      linkText: "View Project",
      link: "https://github.com/davigomesflorencio/print-gnix",
      linkImage: "https://raw.githubusercontent.com/davigomesflorencio/print-gnix/main/docs/prints/macbook.png",
    },
    {
      title: "gemmasenpai-app",
      description:
        "App de animes em Kotlin Multiplatform + Compose Multiplatform (Android e iOS): o usuário faz pedidos em linguagem natural e o Gemma monta a interface.",
      logo: "https://cdn.jsdelivr.net/npm/programming-languages-logos/src/kotlin/kotlin.png",
      linkText: "View Project",
      link: "https://github.com/davigomesflorencio/gemmasenpai-app",
      linkImage: "https://raw.githubusercontent.com/davigomesflorencio/gemmasenpai-app/main/docs/screenshot-android.png",
    },
    {
      title: "gemmasenpai-backend",
      description:
        "Back-end em Python (FastAPI) do GemmaSenpai: o Gemma com LiteRT-LM interpreta o pedido, busca dados no Jikan e TMDB e devolve a interface em JSON A2UI por SSE.",
      logo: "https://cdn.jsdelivr.net/npm/programming-languages-logos/src/python/python.png",
      linkText: "View Project",
      link: "https://github.com/davigomesflorencio/gemmasenpai-backend",
      linkImage: "",
    },
    {
      title: "applewatchcodekotlin",
      description:
        "App para Apple Watch em SwiftUI que mostra as informações do dia escritas como o código de uma classe Kotlin.",
      logo: "/mobile/swift.webp",
      linkText: "View Project",
      link: "https://github.com/davigomesflorencio/applewatchcodekotlin",
      linkImage: "https://raw.githubusercontent.com/davigomesflorencio/applewatchcodekotlin/main/screenshots/01-series-46mm.png",
    },
    {
      title: "example_compose_progressive_blur",
      description:
        "App de demonstração do Progressive Blur do Jetpack Compose, aplicado em capas de álbuns de rock.",
      logo: "https://cdn.jsdelivr.net/npm/programming-languages-logos/src/kotlin/kotlin.png",
      linkText: "View Project",
      link: "https://github.com/davigomesflorencio/example_compose_progressive_blur",
      linkImage: "https://raw.githubusercontent.com/davigomesflorencio/example_compose_progressive_blur/master/assets/rock.png",
    },
    {
      title: "sudokupower",
      description:
        "Sudoku com poderes e muitas animações, para Android (Jetpack Compose) e iOS (SwiftUI), com regras, banco e rede compartilhados em Kotlin Multiplatform.",
      logo: "https://cdn.jsdelivr.net/npm/programming-languages-logos/src/kotlin/kotlin.png",
      linkText: "Repositório privado",
      link: "https://github.com/davigomesflorencio/sudokupower",
      linkImage: "/projects/sudokupower.webp",
      private: true,
    },
    {
      title: "wear_gnix_ia_gemma",
      description:
        "Assistente de IA para Wear OS que roda um modelo Gemma direto no relógio, sem internet. Pergunte por voz ou teclado e mantenha o histórico de conversas.",
      logo: "https://cdn.jsdelivr.net/npm/programming-languages-logos/src/kotlin/kotlin.png",
      linkText: "View Project",
      link: "https://github.com/davigomesflorencio/wear_gnix_ia_gemma",
      linkImage: "https://raw.githubusercontent.com/davigomesflorencio/wear_gnix_ia_gemma/master/docs/screenshots/chat.png",
    },
    {
      title: "chat-gemma",
      description:
        "Aplicativo Android nativo de chat com um modelo Gemma rodando 100% on-device, sem depender de servidor, com Kotlin e Jetpack Compose.",
      logo: "https://cdn.jsdelivr.net/npm/programming-languages-logos/src/kotlin/kotlin.png",
      linkText: "View Project",
      link: "https://github.com/davigomesflorencio/chat-gemma",
      linkImage: "https://raw.githubusercontent.com/davigomesflorencio/chat-gemma/master/screenshots/image.png",
    },
    {
      title: "gnix_count_vehicle",
      description:
        "App Android que usa a câmera traseira para detectar e contar motos e carros em tempo real, totalmente on-device, com contagem por linha virtual.",
      logo: "https://cdn.jsdelivr.net/npm/programming-languages-logos/src/kotlin/kotlin.png",
      linkText: "View Project",
      link: "https://github.com/davigomesflorencio/gnix_count_vehicle",
      linkImage: "https://raw.githubusercontent.com/davigomesflorencio/gnix_count_vehicle/master/screenshots/photo.jpg",
    },
    {
      title: "watchcodekotlin",
      description:
        "Watch face para Wear OS que exibe hora, data, bateria e passos no visual de um trecho de código.",
      logo: "https://cdn.jsdelivr.net/npm/programming-languages-logos/src/kotlin/kotlin.png",
      linkText: "View Project",
      link: "https://github.com/davigomesflorencio/watchcodekotlin",
      linkImage: "/playstore/watchcode-kotlin.webp",
    },
    {
      title: "gnix-wishlist",
      description:
        "Aplicativo iOS nativo para gerenciamento de listas de desejos, com persistência e interface elegante em SwiftUI.",
      logo: "/mobile/swift.webp",
      linkText: "View Project",
      link: "https://github.com/davigomesflorencio/gnix-wishlist",
      linkImage: "https://raw.githubusercontent.com/davigomesflorencio/gnix-wishlist/main/screenshots/1.png",
    },
    {
      title: "gnix-hiya",
      description:
        "Aplicação SwiftUI que demonstra o Apple Intelligence com LLMs on-device via framework FoundationModels.",
      logo: "/mobile/swift.webp",
      linkText: "View Project",
      link: "https://github.com/davigomesflorencio/gnix-hiya",
      linkImage: "https://raw.githubusercontent.com/davigomesflorencio/gnix-hiya/main/screenshots/1.jpeg",
    },
    {
      title: "number_grundy_improper_in_cactus",
      description:
        "Implementação em Julia do número de Grundy k-impróprio Γ_k(G) em cactos, com foco em k = 1.",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/julia/julia-original.svg",
      linkText: "View Project",
      link: "https://github.com/davigomesflorencio/number_grundy_improper_in_cactus",
      linkImage: "",
    },
    {
      title: "tcc_number_grundy_migration_python_to_julia",
      description:
        "Migração para Julia dos algoritmos do TCC sobre o Problema do Número de Grundy (PD, Branch and Bound e formulações PLI com JuMP).",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/julia/julia-original.svg",
      linkText: "View Project",
      link: "https://github.com/davigomesflorencio/tcc_number_grundy_migration_python_to_julia",
      linkImage: "",
    },
    {
      title: "number_grundy_improper_in_three",
      description:
        "Implementação em Julia do número de Grundy k-impróprio Γ_k(G), o maior número de cores da heurística gulosa k-imprópria considerando todas as ordens de vértices.",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/julia/julia-original.svg",
      linkText: "Repositório privado",
      link: "https://github.com/davigomesflorencio/number_grundy_improper_in_three",
      linkImage: "",
      private: true,
    },
    {
      title: "desafio-tecnico-code-con",
      description:
        "Desafio técnico de performance e análise de dados via API, desenvolvido em Python.",
      logo: "https://cdn.jsdelivr.net/npm/programming-languages-logos/src/python/python.png",
      linkText: "View Project",
      link: "https://github.com/davigomesflorencio/desafio-tecnico-code-con",
      linkImage: "",
    },
    {
      title: "curso_aws_clf02_udemy",
      description:
        "ste repositório contém resumos detalhados para a certificação AWS Certified Cloud Practitioner (CLF-C02), baseados no conteúdo oficial e nas melhores práticas da AWS.",
      logo: "https://th.bing.com/th/id/R.01291bcd5d5bb41e503efb8ae01e05d2?rik=AJOrnujEXubM0Q&pid=ImgRaw&r=0",
      linkText: "View Project",
      link: "https://github.com/davigomesflorencio/curso_aws_clf02_udemy",
      linkImage:
        "https://github.com/davigomesflorencio/curso_aws_clf02_udemy/raw/master/photo.jpeg",
    },
    {
      title: "wear_gnix_ia",
      description:
        "App premium para Wear OS com assistência cognitiva por IA, projetado para telas OLED circulares de smartwatches com resposta fluida e elegante.",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg",
      linkText: "View Project",
      link: "https://github.com/davigomesflorencio/wear_gnix_ia",
      linkImage:
        "https://github.com/davigomesflorencio/wear_gnix_ia/raw/main/screenshots/photo.jpeg",
    },
    {
      title: "nlw_operator",
      description:
        "Projeto NLW Operator explorando fundamentos de visão computacional via implementação da rede neural LeNet-5 usando PyTorch.",
      logo: "https://cdn.jsdelivr.net/npm/programming-languages-logos/src/python/python.png",
      linkText: "View Project",
      link: "https://github.com/davigomesflorencio/nlw_operator",
      linkImage:
        "https://github.com/davigomesflorencio/nlw_operator/raw/master/assets/photo.png",
    },
    {
      title: "gnix_honeymoon",
      description:
        "App iOS interativo em SwiftUI que ajuda casais a escolher o destino perfeito de lua de mel através de navegação intuitiva baseada em gestos.",
      logo: "https://cdn.jsdelivr.net/npm/programming-languages-logos/src/swift/swift.png",
      linkText: "View Project",
      link: "https://github.com/davigomesflorencio/gnix_honeymoon",
      linkImage:
        "https://github.com/davigomesflorencio/gnix_honeymoon/raw/main/screenshots/1.png",
    },
    {
      title: "Todo App Swift",
      description:
        "A modern, elegant, and customizable To-Do application built with SwiftUI and powered by Core Data.",
      logo: "https://cdn.jsdelivr.net/npm/programming-languages-logos/src/swift/swift.png",
      linkText: "View Project",
      link: "https://github.com/davigomesflorencio/gnix_todo_app",
      linkImage:
        "https://github.com/davigomesflorencio/gnix_todo_app/raw/main/screenshots/0.jpeg",
    },
    {
      title: "acorda_ai",
      description:
        "Alarme inteligente moderno e fluido desenvolvido especialmente para dispositivos Wear OS.",
      logo: "https://cdn.jsdelivr.net/npm/programming-languages-logos/src/kotlin/kotlin.png",
      linkText: "View Project",
      link: "https://github.com/davigomesflorencio/acorda_ai",
      linkImage:
        "https://github.com/davigomesflorencio/acorda_ai/raw/master/screenshots/photo.jpeg",
    },

    {
      title: "davigomesflorencio",
      description: "Configuração de perfil especial do GitHub.",
      logo: "https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png",
      linkText: "View Project",
      link: "https://github.com/davigomesflorencio/davigomesflorencio",
      linkImage:
        "https://camo.githubusercontent.com/04324691dae5beab982456a94dc25129642edd65896e199f4153b20d4f4e7e9b/68747470733a2f2f6769746875622d70726f66696c652d73756d6d6172792d63617264732e76657263656c2e6170702f6170692f63617264732f73746174733f757365726e616d653d64617669676f6d6573666c6f72656e63696f267468656d653d746f6b796f6e69676874",
    },
    {
      title: "angular_capacitor_pokemon",
      description:
        "Uma aplicação moderna e de alto desempenho desenvolvida com Angular 21 para explorar dados da PokeAPI com busca reativa. Suporte nativo para dispositivos móveis via Capacitor.",
      logo: "https://cdn.jsdelivr.net/npm/programming-languages-logos/src/html/html.png",
      linkText: "View Project",
      link: "https://github.com/davigomesflorencio/angular_capacitor_pokemon",
      linkImage:
        "https://github.com/davigomesflorencio/angular_capacitor_pokemon/raw/master/screenshots/foto2.png",
    },

    {
      title: "scanflow_voice",
      description:
        "Aplicativo móvel em Flutter que transforma texto em fala (TTS) com OCR via câmera ou entrada manual.",
      logo: "https://th.bing.com/th/id/R.bda3a4487ce803cbd7e47f6171ac4560?rik=43Sg3qT4Fnk3GQ&pid=ImgRaw&r=0",
      linkText: "View Project",
      link: "https://github.com/davigomesflorencio/scanflow_voice",
      linkImage:
        "https://github.com/davigomesflorencio/scanflow_voice/raw/master/assets/1.0.0/Screenshot_20251229_165211.jpg",
    },

    {
      title: "face_detector_mlkit",
      description:
        "Detector de faces inteligente usando Google ML Kit com funcionalidades avançadas de reconhecimento facial em tempo real.",
      logo: "https://cdn.jsdelivr.net/npm/programming-languages-logos/src/kotlin/kotlin.png",
      linkText: "View Project",
      link: "https://github.com/davigomesflorencio/face_detector_mlkit",
      linkImage:
        "/projects/face-detector-mlkit.webp",
    },

    {
      title: "gnix_avocados",
      description:
        "Aplicativo de gerenciamento de abacates desenvolvido com Flutter, incluindo rastreamento de inventário e histórico de produções.",
      logo: "/mobile/swift.webp",
      linkText: "View Project",
      link: "https://github.com/davigomesflorencio/gnix_avocados",
      linkImage:
        "https://github.com/davigomesflorencio/gnix_avocados/raw/main/screenshots/0.jpeg",
    },

    {
      title: "gnix_learn_doing",
      description:
        "Plataforma interativa de aprendizado prático onde os usuários podem aprender fazendo, com exercícios e projetos reais.",
      logo: "/mobile/swift.webp",
      linkText: "View Project",
      link: "https://github.com/davigomesflorencio/gnix_learn_doing",
      linkImage:
        "https://github.com/davigomesflorencio/gnix_learn_doing/raw/main/screenshots/0.jpeg",
    },

    {
      title: "gnix_devote",
      description:
        "Aplicativo de devocionais diários desenvolvido em Flutter com notificações agendadas e armazenamento de reflexões pessoais.",
      logo: "/mobile/swift.webp",
      linkText: "View Project",
      link: "https://github.com/davigomesflorencio/gnix_devote",
      linkImage:
        "https://github.com/davigomesflorencio/gnix_devote/raw/main/screenshots/0.jpeg",
    },

    {
      title: "gnix_notes_watchos",
      description:
        "Aplicativo de notas otimizado para watchOS, permitindo criar e sincronizar anotações rapidamente no seu relógio.",
      logo: "/mobile/swift.webp",
      linkText: "View Project",
      link: "https://github.com/davigomesflorencio/gnix_notes_watchos",
      linkImage:
        "https://github.com/davigomesflorencio/gnix_notes_watchos/raw/main/screenshots/0.jpeg",
    },

    {
      title: "gnix_touchdown",
      description:
        "Aplicativo de futebol americano em Flutter com estatísticas de jogadores, placar ao vivo e análises detalhadas de partidas.",
      logo: "/mobile/swift.webp",
      linkText: "View Project",
      link: "https://github.com/davigomesflorencio/gnix_touchdown",
      linkImage:
        "https://github.com/davigomesflorencio/gnix_touchdown/raw/main/screenshots/1.jpeg",
    },

    {
      title: "gnix_africa",
      description:
        "Aplicativo educacional sobre continente africano com conteúdo cultural, histórico e geográfico em Flutter.",
      logo: "/mobile/swift.webp",
      linkText: "View Project",
      link: "https://github.com/davigomesflorencio/gnix_africa",
      linkImage:
        "https://github.com/davigomesflorencio/gnix_africa/raw/main/screenshots/photo_2026-02-06%2011.06.07.jpeg",
    },

    {
      title: "scanner_gnix_mlkit",
      description:
        "Suíte completa de digitalização de documentos, leitor de QR Code e ferramentas de PDF (mesclar, dividir, comprimir, proteger, assinar e marca d'água) em Kotlin, Jetpack Compose e Google ML Kit.",
      logo: "https://cdn.jsdelivr.net/npm/programming-languages-logos/src/kotlin/kotlin.png",
      linkText: "View Project",
      link: "https://github.com/davigomesflorencio/scanner_gnix_mlkit",
      linkImage: "/scannermlkit/banner.webp",
    },

    {
      title: "gnix_fruits",
      description:
        "Guia interativo de frutas desenvolvido em Flutter com informações nutricionais, receitas e benefícios à saúde.",
      logo: "/mobile/swift.webp",
      linkText: "View Project",
      link: "https://github.com/davigomesflorencio/gnix_fruits",
      linkImage:
        "https://github.com/davigomesflorencio/gnix_fruits/raw/main/screenshots/1.jpeg",
    },

    {
      title: "gnix_pinch",
      description:
        "Jogo interativo de gesture touch em Flutter que utiliza detecção de pinch e gestos avançados para gameplay imersivo.",
      logo: "/mobile/swift.webp",
      linkText: "View Project",
      link: "https://github.com/davigomesflorencio/gnix_pinch",
      linkImage:
        "https://github.com/davigomesflorencio/gnix_pinch/raw/main/screenshots/1.jpeg",
    },

    {
      title: "gnix_grocery_list",
      description:
        "Aplicativo de lista de compras com sincronização em tempo real, categorização de produtos e controle de gastos.",
      logo: "/mobile/swift.webp",
      linkText: "View Project",
      link: "https://github.com/davigomesflorencio/gnix_grocery_list",
      linkImage:
        "https://github.com/davigomesflorencio/gnix_grocery_list/raw/main/screenshots/photo.jpeg",
    },

    {
      title: "gnix_pet",
      description:
        "Aplicativo de cuidados com animais de estimação em Flutter, permitindo agendar consultas, medicações e rastrear saúde.",
      logo: "/mobile/swift.webp",
      linkText: "View Project",
      link: "https://github.com/davigomesflorencio/gnix_pet",
      linkImage:
        "https://github.com/davigomesflorencio/gnix_pet/raw/main/screenshots/1.jpeg",
    },

    {
      title: "gnix_hike",
      description:
        "Aplicativo de trilhas e caminhadas desenvolvido em Flutter com rastreamento de localização, mapas e logs de atividades.",
      logo: "/mobile/swift.webp",
      linkText: "View Project",
      link: "https://github.com/davigomesflorencio/gnix_hike",
      linkImage:
        "https://github.com/davigomesflorencio/gnix_hike/raw/main/screenshots/1.jpeg",
    },

    {
      title: "gnix_async_image",
      description:
        "Biblioteca Flutter de otimização e carregamento assíncrono de imagens com cache inteligente e tratamento de erros.",
      logo: "/mobile/swift.webp",
      linkText: "View Project",
      link: "https://github.com/davigomesflorencio/gnix_async_image",
      linkImage:
        "https://github.com/davigomesflorencio/gnix_async_image/raw/main/screenshots/1.jpeg",
    },

    {
      title: "gnix_restart",
      description:
        "Ferramenta de reinicialização de aplicativo em Flutter com sistema de cache e recuperação de estado.",
      logo: "/mobile/swift.webp",
      linkText: "View Project",
      link: "https://github.com/davigomesflorencio/gnix_restart",
      linkImage:
        "https://github.com/davigomesflorencio/gnix_restart/raw/main/screenshots/1.jpeg",
    },

    {
      title: "kmp-app-paginator",
      description:
        "Componente de paginação desenvolvido em Kotlin Multiplatform para uso compartilhado entre Android e iOS.",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg",
      linkText: "View Project",
      link: "https://github.com/davigomesflorencio/kmp-app-paginator",
      linkImage:
        "https://github.com/davigomesflorencio/kmp-app-paginator/raw/main/assets/img1.jpg",
    },

    {
      title: "portifolio-react",
      description:
        "Portfólio interativo desenvolvido em React mostrando projetos, experiências e habilidades técnicas com design moderno.",
      logo: "https://cdn.jsdelivr.net/npm/programming-languages-logos/src/javascript/javascript.png",
      linkText: "View Project",
      link: "https://github.com/davigomesflorencio/portifolio-react",
      linkImage:
        "https://github.com/davigomesflorencio/portifolio-react/raw/master/assets/print.png",
    },
    {
      title: "posts_architeture_bloc",
      description:
        "Projeto Flutter focado em escalabilidade e testabilidade, utilizando Clean Architecture e BLoC para gerenciamento de estado.",
      logo: "https://th.bing.com/th/id/R.bda3a4487ce803cbd7e47f6171ac4560?rik=43Sg3qT4Fnk3GQ&pid=ImgRaw&r=0",
      linkText: "View Project",
      link: "https://github.com/davigomesflorencio/posts_architeture_bloc",
      linkImage:
        "https://github.com/davigomesflorencio/posts_architeture_bloc/raw/master/screenshots/0.jpeg",
    },

    {
      title: "poesias_wear_os",
      description:
        "Aplicativo Flutter para Wear OS que exibe frases criativas de músicas brasileiras.",
      logo: "https://th.bing.com/th/id/R.bda3a4487ce803cbd7e47f6171ac4560?rik=43Sg3qT4Fnk3GQ&pid=ImgRaw&r=0",
      linkText: "View Project",
      link: "https://github.com/davigomesflorencio/poesias_wear_os",
      linkImage:
        "https://github.com/davigomesflorencio/poesias_wear_os/raw/master/screenshots/0.jpeg",
    },

    {
      title: "gnix_pokedex",
      description:
        "Pokedex desenvolvida com Kotlin Multiplatform (KMP), demonstrando código compartilhado entre Android e iOS.",
      logo: "https://cdn.jsdelivr.net/npm/programming-languages-logos/src/kotlin/kotlin.png",
      linkText: "View Project",
      link: "https://github.com/davigomesflorencio/gnix_pokedex",
      linkImage:
        "https://github.com/davigomesflorencio/gnix_pokedex/raw/master/screenshots/0.jpeg",
    },
    {
      title: "Challenge Ionic",
      description:
        "Aplicativo de demonstração Ionic + Angular + Capacitor com integração ao Firebase (Firestore).",
      logo: "https://www.pikpng.com/pngl/b/381-3810329_ionic-framework-icon-clipart.png",
      linkText: "View Project",
      link: "https://github.com/davigomesflorencio/challenge_ionic",
      linkImage:
        "https://github.com/davigomesflorencio/challenge_ionic/raw/master/screenshots/0.jpeg",
    },

    {
      title: "example_security_api_django",
      description:
        "Tutorial de autenticação para Django REST Framework: Sessão, JWT e OAuth2.",
      logo: "https://cdn.jsdelivr.net/npm/programming-languages-logos/src/python/python.png",
      linkText: "View Project",
      link: "https://github.com/davigomesflorencio/example_security_api_django",
      linkImage: "",
    },

    {
      title: "django_pokemon_api",
      description:
        "API em Django para consultar e armazenar dados de Pokémons da PokeAPI com cálculo de score.",
      logo: "https://cdn.jsdelivr.net/npm/programming-languages-logos/src/python/python.png",
      linkText: "View Project",
      link: "https://github.com/davigomesflorencio/django_pokemon_api",
      linkImage: "",
    },

    {
      title: "api_node_prismajs",
      description:
        "API RESTful desenvolvida em Node.js para gerenciamento de produtos, usando Express, Prisma ORM e Zod.",
      logo: "https://cdn.jsdelivr.net/npm/programming-languages-logos/src/javascript/javascript.png",
      linkText: "View Project",
      link: "https://github.com/davigomesflorencio/api_node_prismajs",
      linkImage: "",
    },

    {
      title: "Docker Exemplos",
      description:
        "Guia prático de uso e orquestração com Docker, Docker Swarm, Kubernetes e Minikube.",
      logo: "https://cdn.jsdelivr.net/npm/programming-languages-logos/src/python/python.png",
      linkText: "View Project",
      link: "https://github.com/davigomesflorencio/examples_docker_swarm_kubernetes",
      linkImage: "",
    },

    {
      title: "test_sensors_smartwatch",
      description:
        "Aplicativo Wear OS para monitoramento em tempo real de sensores em relógios inteligentes.",
      logo: "https://cdn.jsdelivr.net/npm/programming-languages-logos/src/kotlin/kotlin.png",
      linkText: "View Project",
      link: "https://github.com/davigomesflorencio/test_sensors_smartwatch",
      linkImage:
        "https://github.com/davigomesflorencio/test_sensors_smartwatch/raw/master/screenshots/0.jpeg",
    },

    {
      title: "nlw_agents_back_end",
      description:
        "Backend de agentes inteligentes desenvolvido durante o evento NLW da Rocketseat.",
      logo: "https://cdn.jsdelivr.net/npm/programming-languages-logos/src/typescript/typescript.png",
      linkText: "View Project",
      link: "https://github.com/davigomesflorencio/nlw_agents_back_end",
      linkImage:
        "https://github.com/davigomesflorencio/nlw_agents_back_end/blob/master/screenshots/0.jpeg?raw=true",
    },
    {
      title: "nlw_agents_front_end",
      description:
        "Frontend moderno desenvolvido com React e Tailwind durante o evento NLW Agents.",
      logo: "https://cdn.jsdelivr.net/npm/programming-languages-logos/src/typescript/typescript.png",
      linkText: "View Project",
      link: "https://github.com/davigomesflorencio/nlw_agents_front_end",
      linkImage:
        "https://github.com/davigomesflorencio/nlw_agents_front_end/raw/master/screenshots/0.jpeg",
    },
  ],
  tecnology: [
    {
      title: "Flutter",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg",
    },
    {
      title: "Kotlin",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg",
    },
    {
      title: "Jetpack Compose",
      logo: "https://www.vectorlogo.zone/logos/android/android-icon.svg",
    },
    {
      title: "Java",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
    },
    {
      title: "TypeScript",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
    },
    {
      title: "Kotlin Multiplatform",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg",
    },
    {
      title: "Python",
      logo: "https://cdn.jsdelivr.net/npm/programming-languages-logos/src/python/python.png",
    },
    {
      title: "JavaScript",
      logo: "https://cdn.jsdelivr.net/npm/programming-languages-logos/src/javascript/javascript.png",
    },
  ],
  certificates: [
      "NLW Agents – Avançado: RocketSeat",
      "NLW Operator – Python: RocketSeat",
      "M001: MongoDB Basics",
      "Curso Angular 9 - Essencial",
      "M200J: MongoDB Java for Java Developers",
      "Docker para Desenvolvedores (com Docker Swarm e Kubernetes)",
      "Curso Certificação Amazon AWS Certified Cloud Practitioner CLF-C02",
      "iOS Development Masterclass 2026 – SwiftUI, SwiftData, AI",
      "Segurança Cibernética V.05/23 - Be Compliance (ou be. LGPD | Standards | Compliance)",
      "Segurança da Informação [V.10/2024]",
      "Be Compliance (ou be. LGPD | Standards | Compliance)"
  ],
  academic: [
    {
      institution: "UFC Campus Quixadá",
      title: "Graduação em Ciência da Computação",
      duration: "Fev 2017 - Dez 2022",
      logo: "/logos/ufc-quixada.webp",
    },
    {
      institution: "EEEP Capelão Frei Orlando",
      title: "Técnico em Informática",
      duration: "Jan 2014 - Dez 2016",
      logo: "/logos/governo-do-ceara.webp",
    },
  ],
  works: [
    {
      company: "FCamara",
      title: "Desenvolvedor Mobile Android",
      duration: "Mar 2026 - Atual",
      logo: "/logos/fcamara.webp",
      contributions: "casas",
    },
    {
      company: "Insight Data Science Lab",
      title: "Desenvolvedor Mobile Pleno",
      duration: "Mar 2023 - Dez 2025",
      logo: "/logos/insight-data-science-lab.webp",
      contributions: "samsung",
    },
    {
      company: "NEX2ME",
      title: "Desenvolvedor Full Stack",
      duration: "Set 2022 - Dez 2022",
      logo: "/logos/nex2me.webp",
    },
    {
      company: "Secretaria de Segurança Pública",
      title: "Desenvolvedor Back-end",
      duration: "Mar 2022 - Nov 2022",
      logo: "/logos/governo-do-ceara.webp",
    },
    {
      company: "UFC Campus Quixadá",
      title: "Desenvolvedor Flutter",
      duration: "Mar 2022 - Jul 2022",
      logo: "/logos/ufc-quixada.webp",
    },
    {
      company: "Universidade Federal do Ceará",
      title: "Bolsista PID",
      duration: "Ago 2020 - Jan 2022",
      logo: "/logos/ufc-quixada.webp",
    },
    {
      company: "IFCE Campus Canindé",
      title: "Suporte Técnico",
      duration: "Jul 2016 - Jan 2017",
      logo: "/logos/ifce.webp",
    },
  ],
  worked: [
    {
      title: "Casas Bahia",
      description:
        "App de e-commerce multi-marca das Casas Bahia, em base híbrida de alta criticidade. Atuo na squad CoreApps (FCamara) na modernização com Coroutines/Flow, Jetpack Compose, multi-módulo e API 37.",
      logo: "/playstore/casasbahia.webp",
      linkText: "Ver na Play Store",
      link: "https://play.google.com/store/apps/details?id=com.novapontocom.casasbahia",
      metrics: "Android | FCamara",
    },
    {
      title: "Ponto Frio",
      description:
        "App de e-commerce do Ponto Frio, da mesma base multi-marca do app Casas Bahia, com foco em performance, segurança (mTLS/certificate pinning) e qualidade de código.",
      logo: "/playstore/pontofrio.webp",
      linkText: "Ver na Play Store",
      link: "https://play.google.com/store/apps/details?id=com.sonyericsson.pontofrio",
      metrics: "Android | FCamara",
    },
    {
      title: "Extra",
      description:
        "App de e-commerce do Extra, da mesma base multi-marca do app Casas Bahia, com foco em performance, segurança (mTLS/certificate pinning) e qualidade de código.",
      logo: "/playstore/extra.webp",
      linkText: "Ver na Play Store",
      link: "https://play.google.com/store/apps/details?id=com.novapontocom.extra",
      metrics: "Android | FCamara",
    },
    {
      title: "Samsung AI4Wellness",
      description:
        "Apps nativos para Android e Samsung Galaxy Watch com Kotlin, Jetpack Compose e KMP, coletando métricas fisiológicas com Samsung Health Sensor SDK. 90% de cobertura de testes, em uso contínuo em pesquisas ativas.",
      logo: "/ic_samsung_health.webp",
      linkText: "Saiba mais",
      link: "https://developer.samsung.com/health/sensor",
      metrics: "Wear OS | Insight Data Science Lab",
    },
  ],
  playstore: [
    {
      title: "Sudoku Powers",
      description:
        "Sudoku com poderes e muitas animações, para Android e iOS, com regras e banco compartilhados em Kotlin Multiplatform.",
      logo: "/sudokupower/icon.webp",
      metrics: "KMP | Compose | SwiftUI",
      detailsLink: "/sudokupower",
    },
    {
      title: "Acordaí",
      description:
        "Despertador inteligente e minimalista projetado especificamente para dispositivos Wear OS, garantindo que você nunca perca seus compromissos diretamente do seu pulso.",
      logo: "/playstore/acordai.webp",
      linkText: "Ver na Play Store",
      link: "https://play.google.com/store/apps/details?id=davi.android.alarmapp",
      metrics: "Wear OS | +100 Downloads",
      detailsLink: "/acordai",
    },
    {
      title: "WatchCode Kotlin",
      description:
        "Watchface temática de programação desenvolvida em Kotlin para Wear OS. O design perfeito para desenvolvedores que querem exibir sua paixão no pulso.",
      logo: "/playstore/watchcode-kotlin.webp",
      linkText: "Ver na Play Store",
      link: "https://play.google.com/store/apps/details?id=com.davi.dev.watchfacecodekotlin",
      metrics: "Paid App | Kotlin | Wear OS",
    },
    {
      title: "Blaze Bird",
      description:
        "Um jogo arcade desafiador e viciante onde você controla um pássaro em um ambiente dinâmico. Teste seus reflexos!",
      logo: "/playstore/blaze-bird.webp",
      linkText: "Ver na Play Store",
      link: "https://play.google.com/store/apps/details?id=com.davi.dev.blazebird",
      metrics: "Arcade Game",
    },
    {
      title: "WatchCode",
      description:
        "A versão clássica do WatchCode. Uma watchface elegante com estética de código para amantes de tecnologia.",
      logo: "/playstore/watchcode.webp",
      linkText: "Ver na Play Store",
      link: "https://play.google.com/store/apps/details?id=com.davi.dev.watchfacecode",
      metrics: "Wear OS",
    },
    {
      title: "Face Detector - DF MLKIT",
      description:
        "Aplicação demonstrativa do poder do Google ML Kit, detectando faces com precisão e velocidade em tempo real.",
      logo: "/facedetector/icon.webp",
      linkText: "Ver na Play Store",
      link: "https://play.google.com/store/apps/details?id=com.davi.dev.face_detect_scan",
      metrics: "AI/ML | Google ML Kit",
      detailsLink: "/facedetector-mlkit",
    },
    {
      title: "Text Detector MLKIT",
      description:
        "Extraia texto de imagens em tempo real com facilidade usando esta ferramenta baseada no Google ML Kit.",
      logo: "/playstore/text-detector.webp",
      linkText: "Ver na Play Store",
      link: "https://play.google.com/store/apps/details?id=com.davi.dev.text_detector_google_ml_kit",
      metrics: "OCR | Google ML Kit",
    },
    {
      title: "Scanner MLKit",
      description:
        "Suíte completa de scanner de documentos, leitor de QR Code e ferramentas de PDF (mesclar, dividir, proteger, comprimir, assinar e marca d'água) com Google ML Kit e Jetpack Compose.",
      logo: "/scannermlkit/icon.webp",
      linkText: "Ver na Play Store",
      link: "https://play.google.com/store/apps/details?id=com.davi.dev.scannermlkit",
      metrics: "PDF Toolkit | Google ML Kit",
      detailsLink: "/scanner-mlkit",
    },
    {
      title: "Screenshot Gnix",
      description:
        "Aplicativo multiplataforma de edição e exportação de screenshots desenvolvido com Kotlin Multiplatform e Compose Multiplatform. Disponível para Android, iOS e Desktop.",
      logo: "/screenshotgnix/icon.webp",
      linkText: "Ver no GitHub",
      link: "https://github.com/davigomesflorencio/screenshot_kmp_gnix",
      metrics: "KMP | Compose Multiplatform",
      detailsLink: "/screenshot",
    },
  ],
};

export default INFO;
