# API

## Como rodar

```bash
npm install
npm run dev
```

## Endpoints

Base URL: `http://localhost:3001/api/filme`

### GET `/filmes`
Retorna a lista de todos os filmes.

---

### POST `/filmes`
Cria um novo filme.

**Body (JSON):**
```json
{
  "titulo": "Inception",
  "ano": 2010,
  "genero": "Ficção Científica",
  "diretor": "Christopher Nolan"
}
```

## Workflow

Foi adotado o **Github Flow** por ser um fluxo simples. O projeto conta com apenas um ambiente (produção), sem CI/CD configurado e uma única desenvolvedora. Por se tratar de um protótipo simples, qualquer outra workflow adicionaria complexidade desnecessária ao desenvolvimento.