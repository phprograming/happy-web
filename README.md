# Happy Web

Interface web para encontrar orfanatos no mapa e cadastrar novos.

## Funcionalidades

- Mapa com os orfanatos cadastrados
- Página com fotos, instruções e horário de visita
- Cadastro com seleção no mapa e prévia das fotos

## Tecnologias

React · TypeScript · React Router · Leaflet · Mapbox · Axios

## Como executar

Inicie antes a [API](https://github.com/phprograming/happy-api).

```bash
git clone https://github.com/phprograming/happy-web.git
cd happy-web
yarn
cp .env.example .env      # informe o token do Mapbox
yarn start
```

Use `REACT_APP_API_URL` se a API não estiver em `http://localhost:3333`.

O projeto usa `react-scripts` 3. Em Node.js 17 ou superior, defina `NODE_OPTIONS=--openssl-legacy-provider`.

## Sobre

Projeto de estudo feito a partir da Next Level Week 3 da Rocketseat.

Desenvolvido por **Paulo Henrique Barbosa Santos** · [LinkedIn](https://www.linkedin.com/in/paulo-henrique-barbosa/) · [GitHub](https://github.com/phprograming)
