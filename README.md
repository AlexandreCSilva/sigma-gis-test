# Sigma Teste GIS

Sistema simples para upload, visualização e análise de arquivos GeoJSON com marcadores customizados.

## Pré-requisitos

- [Docker](https://www.docker.com/)
- [Docker Compose](https://docs.docker.com/compose/)
- [Python 3](https://www.python.org/downloads/)

## Instalação e Execução

1. **Clone o repositório:**

   ```bash
   git clone git@github.com:AlexandreCSilva/sigma-gis-test.git
   cd sigma-gis-test
   ```

2. **Configure as variáveis de ambiente do backend:**

   Crie um arquivo `.env` dentro da pasta `back-end-server` com o seguinte conteúdo:

   ```
   UPLOAD_DIRECTORY=media
   ```

3. **Suba os containers com Docker Compose:**

   ```bash
   docker-compose up --build
   ```

   Isso irá:
   - Construir e iniciar o backend (FastAPI) na porta `8000`
   - Construir e iniciar o frontend (Vite/React) na porta `5173`

4. **Acesse a aplicação:**

   - Frontend: [http://localhost:5173](http://localhost:5173)
   - Backend (API): [http://localhost:8000/docs](http://localhost:8000/docs)

## Desenvolvimento Local (sem Docker)

### Backend

```bash
cd back-end-server
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
export UPLOAD_DIRECTORY=uploads
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

### Frontend

```bash
cd front-end-server
npm install
npm run dev
```

Acesse [http://localhost:5173](http://localhost:5173).

## Documentação
 
  [Link para a coleção Postman]( https://api.postman.com/collections/29540652-7bdfb95b-a893-4f40-aa12-129cd7375ce9?access_key=PMAT-01K5WBD591BP9EQ824MC8SF7HE)

## Observações

- Certifique-se de que as portas 8000 e 5173 estejam livres.
