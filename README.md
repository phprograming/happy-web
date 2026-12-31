# Happy Web

Interface web para encontrar orfanatos no mapa e cadastrar novos.

## Funcionalidades

- Mapa com os orfanatos cadastrados
- Página com fotos, instruções e horário de visita
- Cadastro com seleção no mapa e prévia das fotos

## Tecnologias

React 19 · TypeScript · Vite · React Router · Leaflet · Axios

## Como executar

Requer Node.js 22. Inicie antes a [API](https://github.com/phprograming/happy-api).

```bash
git clone https://github.com/phprograming/happy-web.git
cd happy-web
npm install
npm run dev      # http://localhost:5173
```

O mapa usa o OpenStreetMap. Para usar o Mapbox ou outro endereço da API, copie `.env.example` para `.env` e preencha `VITE_MAPBOX_TOKEN` ou `VITE_API_URL`.

## Sobre

Projeto de estudo feito a partir da Next Level Week 3 da Rocketseat.

Desenvolvido por **Paulo Henrique Barbosa Santos** · [LinkedIn](https://www.linkedin.com/in/paulo-henrique-barbosa/) · [GitHub](https://github.com/phprograming)
